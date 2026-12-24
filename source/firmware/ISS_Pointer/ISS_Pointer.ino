/*
  ISS POINTER - full firmware
  ---------------------------------------------------------------------------
  Board:      "ESP32 Dev Module"   (Tools > Board > esp32)
  Libraries:  Adafruit NeoPixel, Adafruit SSD1306 (accept GFX/BusIO),   (the motors no longer need ESP32Servo)
              WiFiManager by tzapu
  Files:      ISS_Pointer.ino  astro.h  motion.h  compass.h  screen.h  oledpush.h  logo.h  relay.h  PubSubClient.h/.cpp  webpage.h  face.h  icon.h  qr_code.c/.h  (keep them all in this folder)

  Pins (same as the bench test that passed):
    SDA 21   SCL 22   ring data 18 (through 330 ohm)
    pan servo 25   tilt servo 26   button 27 to GND   (BOOT button also works)

  First boot: join the Wi-Fi called "ISS-Pointer-Setup" on a phone and pick the home Wi-Fi.
  Then open  http://pointer.local  (or the address shown on the little screen).
  Hold the button while plugging in to forget the Wi-Fi.
*/

#include <WiFi.h>
#include <WiFiManager.h>
#include <esp_system.h>
#include <WebServer.h>
#include <ESPmDNS.h>
#include <Preferences.h>
#include <LittleFS.h>
#include <HTTPClient.h>
#include <WiFiClientSecure.h>
#include <Update.h>
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <Adafruit_NeoPixel.h>
#include <esp_task_wdt.h>
#include <time.h>
#include <sys/time.h>
#include <esp_ota_ops.h>
#include "astro.h"
#include "webpage.h"
#include "face.h"
#include "qr_code.h"
#include "icon.h"
extern volatile bool rlUp; extern volatile int otaState, otaPct; extern char otaErr[80];   // (relay.h)

#define FW_VER 25

// ------------------------------------------------------------------ pins and tuning
#define PIN_SDA   21
#define PIN_SCL   22
#define PIN_RING  18
#define PIN_PAN   25
#define PIN_TILT  26
#define PIN_BTN   27
#define PIN_BOOT   0

#define NUM_LEDS   24
#define RING_ZERO   0       // which LED sits at the "north mark" (0..23). Change if north shows up on the wrong LED.
#define RING_DIR    1       // 1 or -1. Flip to -1 if the ring's LEDs run the other way around.
#define LED_MA_MAX    350   // most current the light ring may draw (mA)
#define LED_MA_MOVING 200   // ...while a motor is working
#define RING_MAX    0.5f    // overall ring brightness cap (0..1). Keeps a power bank happy.
#define SLEW_DPS    90.0    // servo speed limit, degrees per second
#define SERVO_US_MIN 500
#define SERVO_US_MAX 2400
#define TRACK_DPS    4.0   // slowest following speed (stars barely move)
#define SERVO_US_LO  300     // widest pulses allowed, so Level can reach a little past the usual ends
#define SERVO_US_HI  2650

// ------------------------------------------------------------------ hardware objects
Adafruit_SSD1306 oled(128, 64, &Wire, -1);
Adafruit_NeoPixel ring(NUM_LEDS, PIN_RING, NEO_GRB + NEO_KHZ800);
WebServer server(80);
Preferences prefs;
bool haveOled = false;
uint8_t compassAddr = 0;

// ------------------------------------------------------------------ settings (saved to flash)
const int CYC_ID[6] = { B_MOON, B_MERCURY, B_VENUS, B_MARS, B_JUPITER, B_SATURN };
const char* CYC_KEY[6] = { "moon", "mercury", "venus", "mars", "jupiter", "saturn" };

struct Settings {
  double lat = 38.58, lon = -121.49;
  char place[56] = "Not set yet (showing Sacramento, CA)";
  int lead = 10;
  bool alert = true;
  int bd = 100, bn = 25;
  bool cyc[6] = { true, true, true, true, true, true };
  char red[8] = "off";
  bool locSet = false;
  // aim adjustments (Setup > Fine-tune the arm). Reverse = the motor turns the other way; trim = small offset in degrees.
  bool panRev = true, tiltRev = false;
  bool restServos = true;
  int armSpeed = 90;           // degrees per second (Setup > Fine-tune the arm > Arm speed)     // stop the hold signal once the arm is still, so the motors go quiet
  bool useCompass = true;      // false = fixed mount: ignore the compass, the case's north mark stays where it was put
  int panTrim = 0, tiltTrim = 0;
  int tiltLevel = 0;
  int northOff = 0;            // set north with the lights: the direction the case's LED-0 side faces (degrees)           // Level: stretches tilt away from upright so the horizon comes out flat (upright stays put)
} S;

struct CompassCal {
  bool valid = false;        // hard-iron calibration done
  float offX = 0, offY = 0, sclX = 1, sclY = 1;
  int sign = 1;              // +1 if turning the case clockwise makes the heading rise
  bool haveNorth = false;
  float h0 = 0;              // heading when "north saved"
  float m0 = 0;              // how strong the Earth's field read then (a magnet nearby changes it)
  int ref = 0;               // which version of the reading method h0 came from (25 = lights off, motors resting)
  float rough = -1;          // how even the calibration circle was (0.03 = 3%), -1 = not known
} CAL;

// ------------------------------------------------------------------ targets
enum Kind { K_ISS, K_BODY, K_EQ, K_FREE, K_HOME, K_PLACE, K_SAT };
struct Target {
  Kind kind = K_ISS;
  int body = -1;
  double ra = 0, dec = 0, az = 0, alt = 0;
  char name[32] = "Space Station";
  char pid[10] = "";                 // which saved place (K_PLACE)
  bool caseRel = false;              // hand control measured from the case's north mark (LED 0), ignoring the compass
  double vaz = 0, valt = 0, t0 = 0;  // a target the app keeps feeding (an older app and a satellite): its speed, and when az/alt were true
  IssEl el = { false, 0, 0, 0, 0, 0, 0, 0 };   // K_SAT: its orbit, so the arm can follow it alone, at its own pace, with the app closed
  double riseAz = -1;                // K_SAT: where it comes up next (from the app)
};
Target TG;

// ------------------------------------------------------------------ "my places": saved on the pointer so every phone sees them
// The first place is the special one: it gets the cartoon and the heart on the screen, and always follows the planets in the button cycle.
// No names, spots or pictures are written in this code, because the code and the update files are public. The app sends them, and they are
// kept only in here: the list in /places.txt, each photo as a text file next to it.
#define MAX_PLACES 8
struct Place { char id[10]; char name[20]; double lat, lon; };
Place PLC[MAX_PLACES];
int nPlc = 0;
bool fsOk = false;
int placeIndex(const char* id) { for (int i = 0; i < nPlc; i++) if (!strcmp(PLC[i].id, id)) return i; return -1; }
bool okId(const char* s) { size_t n = strlen(s); if (n < 1 || n > 9) return false; for (size_t i = 0; i < n; i++) if (!isalnum((unsigned char)s[i])) return false; return true; }
void placesSave() {
  if (!fsOk) return;
  File f = LittleFS.open("/places.txt", "w"); if (!f) return;
  for (int i = 0; i < nPlc; i++) f.printf("%s|%s|%.5f|%.5f\n", PLC[i].id, PLC[i].name, PLC[i].lat, PLC[i].lon);
  f.close();
}
void placesLoad() {
  nPlc = 0;
  fsOk = LittleFS.begin(true);
  if (!fsOk) return;
  File f = LittleFS.open("/places.txt", "r"); if (!f) return;      // nothing yet: a linked phone sends the list it kept, or you add places in the app
  while (f.available() && nPlc < MAX_PLACES) {
    String ln = f.readStringUntil('\n'); ln.trim();
    int a = ln.indexOf('|'), b = ln.indexOf('|', a + 1), c = ln.indexOf('|', b + 1);
    if (a < 1 || b < 0 || c < 0) continue;
    String id = ln.substring(0, a), nm = ln.substring(a + 1, b);
    if (!okId(id.c_str())) continue;
    strlcpy(PLC[nPlc].id, id.c_str(), sizeof PLC[nPlc].id); strlcpy(PLC[nPlc].name, nm.c_str(), sizeof PLC[nPlc].name);
    double la = ln.substring(b + 1, c).toDouble(), lo = ln.substring(c + 1).toDouble();
    PLC[nPlc].lat = la < -90 ? -90 : (la > 90 ? 90 : la); PLC[nPlc].lon = lo < -180 ? -180 : (lo > 180 ? 180 : lo);
    nPlc++;
  }
  f.close();
}

IssEl ISS = { false, 0, 0, 0, 0, 0, 0, 0 };
uint32_t tleFetchedAt = 0;
bool tleEverTried = false;

// live values
double tgtAz = 180, tgtAlt = 0;           // true compass direction of the current target
bool tgtOk = false, takeover = false;
double sunAlt = 0;
IssState issNow;
bool issNowOk = false;
double nextVisibleStart = 0;              // Unix ms of the next visible ISS pass (0 = none within a day)
volatile float panPhys = 90, tiltPhys = 90;   // where the motors are being driven (written by the motor task)
double wantPan = 90, wantTilt = 90;           // where the target is (servo angles), worked out 4 times a second
double wantVP = 0, wantVT = 0;                // how fast that is moving (degrees per second)
uint32_t wantAt = 0;                          // when it was worked out
float driftNow = NAN;                    // compass heading minus the saved north at the last check, for the app to display
bool wifiUp = false;
int rstWhy = 0;                           // why the ESP32 last restarted
uint32_t powerDips = 0;                   // how many restarts were caused by a power dip (brownout)
uint32_t btnPresses = 0;                  // shown in the app so a loose button wire is easy to spot
uint32_t qrUntil = 0;                     // hold the button 1.5 s: a QR code for the app shows until this time
char ipText[20] = "";

// ------------------------------------------------------------------ small helpers
// Safety net for updates from far away: a new version is on trial until it has run for a while with Wi-Fi (see loop()).
// If it crashes or can't get online before then, the ESP32 goes back to the version before it, all by itself.
extern "C" bool verifyRollbackLater() { return true; }
double nowMs() {
  struct timeval tv; gettimeofday(&tv, NULL);
  return tv.tv_sec * 1000.0 + tv.tv_usec / 1000.0;
}
bool timeOk() { return time(nullptr) > 1700000000; }
double clampd(double v, double a, double b) { return v < a ? a : (v > b ? b : v); }

void servoFor(double az, double alt, double* pan, double* tilt) {
  if (alt < 0) alt = 0;
  az = nrm(az);
  if (az >= 90 && az < 270) { *pan = az - 90; *tilt = alt; }
  else { *pan = (az < 90 ? az + 90 : az - 270); *tilt = 180 - alt; }
}
void anglesFor(double pan, double tilt, double* az, double* alt) {
  double a = pan + 90;
  if (tilt <= 90) { *az = nrm(a); *alt = tilt; }
  else { *az = nrm(a + 180); *alt = 180 - tilt; }
}
double motorAngle(double logical, bool rev, int trim) { return clampd((rev ? 180 - logical : logical) + trim, 0, 180); }
// ------------------------------------------------------------------ motors
// The motors run on their own task, 50 times a second, so the arm moves at an even pace no matter what else
// is busy (the screen, the app, the internet). motion.h shapes every move: it speeds up and slows down gently,
// a small correction is one quick smooth swing, and a moving target is followed continuously.
// Quiet hold: after the arm has been still for REST_MS both motors stop getting pulses (no hum, no hunting).
// Any move wakes BOTH first, so neither motor is ever limp (and rattling) while the other one works.
#include "motion.h"
#define REST_MS 2500
static portMUX_TYPE mMux = portMUX_INITIALIZER_UNLOCKED;
static MGoal mGoal;                       // where the loop wants the arm (shared with the motor task)
volatile bool motorsOn = false;           // the motors are getting pulses
volatile bool armBusy = false;            // the arm is moving or following
volatile uint32_t lastServoMove = 0;      // last time a motor got a new position
volatile bool motorsHush = false;         // keep the motors off (while the compass is read, and just before a restart)
bool parkActive = false;                  // arm held at the compass-check parking spot
double goalP = 90, goalT = 90;            // the goal last handed to the motors
void setGoal(double p, double t, double vp, double vt, uint32_t at) {
  goalP = p; goalT = t;
  portENTER_CRITICAL(&mMux);
  mGoal.p = p; mGoal.t = t; mGoal.vp = vp; mGoal.vt = vt; mGoal.at = at;
  portEXIT_CRITICAL(&mMux);
}
bool slewing() { return fabs(goalP - panPhys) > 1.5 || fabs(goalT - tiltPhys) > 1.5; }
static uint32_t dutyFor(double us) { return (uint32_t)lround(us * 65536.0 / 20000.0); }        // 50 Hz pulses, 16-bit: 0.3 us steps
static uint32_t panDuty(float pos) {
  double p = motorAngle(clampd(pos, 0, 180), S.panRev, S.panTrim);
  return dutyFor(clampd(SERVO_US_MIN + p * (SERVO_US_MAX - SERVO_US_MIN) / 180.0, SERVO_US_MIN, SERVO_US_MAX));
}
static uint32_t tiltDuty(float pos) {
  double tl = 90 + (clampd(pos, 0, 180) - 90) * (1 + S.tiltLevel / 90.0);   // Level: upright fixed, horizon stretched
  double t = clampd((S.tiltRev ? 180 - tl : tl) + S.tiltTrim, -20, 205);       // may go a little past 0/180 for Level
  return dutyFor(clampd(SERVO_US_MIN + t * (SERVO_US_MAX - SERVO_US_MIN) / 180.0, SERVO_US_LO, SERVO_US_HI));
}
static void motorsPower(bool on, uint32_t dP, uint32_t dT) {
  if (on == motorsOn) return;
  if (on) {                                                    // tilt first, then pan: their start-up surges never overlap
    ledcAttach(PIN_TILT, 50, 16); ledcWrite(PIN_TILT, dT);
    vTaskDelay(pdMS_TO_TICKS(120));
    ledcAttach(PIN_PAN, 50, 16); ledcWrite(PIN_PAN, dP);
  } else {
    // Go quiet between two pulses, never in the middle of one: a pulse cut short reads as a wrong position and makes the
    // motor twitch. (Leaving the signal at zero also means the next wake-up starts with a whole pulse.)
    ledcWrite(PIN_PAN, 0); ledcWrite(PIN_TILT, 0);
    vTaskDelay(pdMS_TO_TICKS(45));
    ledcDetach(PIN_PAN); ledcDetach(PIN_TILT);
    pinMode(PIN_PAN, OUTPUT); digitalWrite(PIN_PAN, LOW); pinMode(PIN_TILT, OUTPUT); digitalWrite(PIN_TILT, LOW);
  }
  motorsOn = on;
}
static void motionTask(void*) {
  static MState st; st.begin(panPhys, tiltPhys);
  uint32_t lastDP = 0, lastDT = 0, quietSince = millis();
  TickType_t wake = xTaskGetTickCount();
  for (;;) {
    vTaskDelayUntil(&wake, pdMS_TO_TICKS(20));
    MGoal g; portENTER_CRITICAL(&mMux); g = mGoal; portEXIT_CRITICAL(&mMux);
    bool busy = motionStep(st, g, millis(), (float)clampd(S.armSpeed, 30, 300), 0.02f);
    panPhys = st.outP; tiltPhys = st.outT; armBusy = busy;
    uint32_t dP = panDuty(st.outP), dT = tiltDuty(st.outT);
    bool changed = dP != lastDP || dT != lastDT;
    if (busy || changed) quietSince = millis();
    bool want = !motorsHush && (!S.restServos || millis() - quietSince < REST_MS);
    if (want && !motorsOn) { motorsPower(true, dP, dT); wake = xTaskGetTickCount(); }   // (waking takes a moment: don't rush to catch up)
    else if (!want && motorsOn) { motorsPower(false, 0, 0); wake = xTaskGetTickCount(); }
    if (motorsOn) { if (dP != lastDP) ledcWrite(PIN_PAN, dP); if (dT != lastDT) ledcWrite(PIN_TILT, dT); }
    if (changed) lastServoMove = millis();
    lastDP = dP; lastDT = dT;
  }
}
void motionStart() { xTaskCreatePinnedToCore(motionTask, "motion", 4096, nullptr, 3, nullptr, 1); }
// Remember where the arm is, so the next power-up starts from there instead of snapping to the middle.
void posSaveTick() {
  static uint32_t last = 0; static float sp = -999, st = -999;
  if (sp < -900) { sp = panPhys; st = tiltPhys; }
  if (parkActive || fabs(panPhys - sp) + fabs(tiltPhys - st) < 2) return;               // (the parking spot is only a stop-over)
  bool still = !armBusy && !slewing() && millis() - lastServoMove > 1500;             // it just arrived somewhere: note it soon,
  if (millis() - last < (still ? 5000u : 30000u)) return;                             // and every half minute while it follows something
  last = millis(); sp = panPhys; st = tiltPhys;
  prefs.begin("iss", false); prefs.putFloat("pPan", sp); prefs.putFloat("pTilt", st); prefs.end();
}
const char* dir8(double az) {
  static const char* D[8] = { "N", "NE", "E", "SE", "S", "SW", "W", "NW" };
  return D[((int)floor(nrm(az) / 45.0 + 0.5)) % 8];
}

// ------------------------------------------------------------------ tiny JSON reading (no library needed)
bool jfind(const String& b, const char* key, int& pos) {
  String k = String("\"") + key + "\":";
  int i = b.indexOf(k);
  if (i < 0) return false;
  pos = i + k.length();
  while (pos < (int)b.length() && b[pos] == ' ') pos++;
  return true;
}
bool jnum(const String& b, const char* key, double& out) {
  int p; if (!jfind(b, key, p)) return false;
  out = b.substring(p).toDouble();
  return true;
}
bool jbool(const String& b, const char* key, bool& out) {
  int p; if (!jfind(b, key, p)) return false;
  out = b.startsWith("true", p);
  return true;
}
bool jstr(const String& b, const char* key, char* out, size_t cap) {
  int p; if (!jfind(b, key, p)) return false;
  if (p >= (int)b.length() || b[p] != '"') return false;
  p++;
  size_t n = 0;
  while (p < (int)b.length() && b[p] != '"' && n + 1 < cap) {
    if (b[p] == '\\' && p + 1 < (int)b.length()) p++;
    out[n++] = b[p++];
  }
  out[n] = 0;
  return true;
}
String jescape(const char* s) {
  String o;
  for (; *s; s++) { if (*s == '"' || *s == '\\') o += '\\'; if ((uint8_t)*s >= 32) o += *s; }
  return o;
}

// ------------------------------------------------------------------ saved data
void loadAll() {
  prefs.begin("iss", true);
  S.lat = prefs.getDouble("lat", S.lat);
  S.lon = prefs.getDouble("lon", S.lon);
  String pl = prefs.getString("place", S.place); pl.toCharArray(S.place, sizeof S.place);
  S.lead = prefs.getInt("lead", S.lead);
  S.alert = prefs.getBool("alert", S.alert);
  S.bd = prefs.getInt("bd", S.bd);
  S.bn = prefs.getInt("bn", S.bn);
  for (int i = 0; i < 6; i++) S.cyc[i] = prefs.getBool(CYC_KEY[i], true);
  String rd = prefs.getString("red", "off"); rd.toCharArray(S.red, sizeof S.red);
  S.locSet = prefs.getBool("locSet", false);
  S.panRev = prefs.getBool("panRev", true); S.tiltRev = prefs.getBool("tiltRev", false); S.useCompass = prefs.getBool("useComp", true); S.restServos = prefs.getBool("restSv", true); S.armSpeed = prefs.getInt("armSpd", 90);
  S.panTrim = prefs.getInt("panTrim", 0); S.tiltTrim = prefs.getInt("tiltTrim", 0); S.tiltLevel = prefs.getInt("tiltLvl", 0); S.northOff = prefs.getInt("nOff", 0);
  CAL.valid = prefs.getBool("cValid", false);
  CAL.offX = prefs.getFloat("cOffX", 0); CAL.offY = prefs.getFloat("cOffY", 0);
  CAL.sclX = prefs.getFloat("cSclX", 1); CAL.sclY = prefs.getFloat("cSclY", 1);
  CAL.sign = prefs.getInt("cSign", 1);
  CAL.haveNorth = prefs.getBool("cNorth", false);
  CAL.h0 = prefs.getFloat("cH0", 0); CAL.m0 = prefs.getFloat("cM0", 0); CAL.ref = prefs.getInt("cRef", 0); CAL.rough = prefs.getFloat("cRgh", -1);
  prefs.end();
}
void saveSettings() {
  prefs.begin("iss", false);
  prefs.putDouble("lat", S.lat); prefs.putDouble("lon", S.lon);
  prefs.putString("place", S.place);
  prefs.putInt("lead", S.lead); prefs.putBool("alert", S.alert);
  prefs.putInt("bd", S.bd); prefs.putInt("bn", S.bn);
  for (int i = 0; i < 6; i++) prefs.putBool(CYC_KEY[i], S.cyc[i]);
  prefs.putString("red", S.red);
  prefs.putBool("locSet", S.locSet);
  prefs.putBool("panRev", S.panRev); prefs.putBool("tiltRev", S.tiltRev); prefs.putBool("useComp", S.useCompass); prefs.putBool("restSv", S.restServos); prefs.putInt("armSpd", S.armSpeed);
  prefs.putInt("panTrim", S.panTrim); prefs.putInt("tiltTrim", S.tiltTrim); prefs.putInt("tiltLvl", S.tiltLevel); prefs.putInt("nOff", S.northOff);
  prefs.end();
}
void saveCal() {
  prefs.begin("iss", false);
  prefs.putBool("cValid", CAL.valid);
  prefs.putFloat("cOffX", CAL.offX); prefs.putFloat("cOffY", CAL.offY);
  prefs.putFloat("cSclX", CAL.sclX); prefs.putFloat("cSclY", CAL.sclY);
  prefs.putInt("cSign", CAL.sign);
  prefs.putBool("cNorth", CAL.haveNorth); prefs.putFloat("cH0", CAL.h0); prefs.putFloat("cM0", CAL.m0); prefs.putInt("cRef", CAL.ref); prefs.putFloat("cRgh", CAL.rough);
  prefs.end();
}

// ------------------------------------------------------------------ ISS orbit data (TLE)
bool parseTleLines(String l1, String l2, bool save) {
  l1.trim(); l2.trim();
  if (l1.length() < 60 || l2.length() < 60) return false;
  if (!l1.startsWith("1 25544") || !l2.startsWith("2 25544")) return false;
  int yy = l1.substring(18, 20).toInt();
  double day = l1.substring(20, 32).toDouble();
  int year = yy < 57 ? 2000 + yy : 1900 + yy;
  IssEl e;
  e.epoch = ((double)daysFromCivil(year, 1, 1) + (day - 1.0)) * 86400000.0;
  e.inc = l2.substring(8, 16).toDouble();
  e.raan = l2.substring(17, 25).toDouble();
  String es = l2.substring(26, 33); es.trim();
  e.ecc = (String("0.") + es).toDouble();
  e.argp = l2.substring(34, 42).toDouble();
  e.ma = l2.substring(43, 51).toDouble();
  e.n = l2.substring(52, 63).toDouble();
  if (e.n < 14 || e.n > 17 || e.inc < 50 || e.inc > 53 || e.ecc > 0.02) return false;
  e.ok = true;
  ISS = e;
  if (save) {
    prefs.begin("iss", false);
    prefs.putString("tle1", l1); prefs.putString("tle2", l2);
    prefs.end();
  }
  return true;
}
void loadTle() {
  prefs.begin("iss", true);
  String a = prefs.getString("tle1", ""), b = prefs.getString("tle2", "");
  prefs.end();
  if (a.length()) parseTleLines(a, b, false);
}
// The download runs in the background (in the relay task, relay.h), so a slow or stuck connection can never
// freeze the arm, the screen or the app. (It used to run in the main loop and could hold everything for minutes.)
static volatile int tleJob = 0;                  // 0 idle, 1 wanted/downloading, 2 got it, 3 failed
static char tleL1[72], tleL2[72];
bool fetchTle() {                                // ask for a download (the relay task does it)
  if (tleJob == 1) return false;
  tleJob = 1; return true;
}
void tleCollect() {                              // the loop picks up the result
  if (tleJob == 2) { parseTleLines(String(tleL1), String(tleL2), true); tleJob = 0; }
  else if (tleJob == 3) { tleJob = 0; tleFetchedAt = ISS.ok ? millis() - 43200000UL + 1800000UL : millis(); }   // didn't work: try again in 30 minutes (10 if there is no orbit data at all)
}

// ------------------------------------------------------------------ the wires shared by the screen and the compass (I2C)
#include "compass.h"
#include "oledpush.h"
void i2cWrite(uint8_t addr, uint8_t reg, uint8_t val) {
  Wire.beginTransmission(addr); Wire.write(reg); Wire.write(val); Wire.endTransmission();
}
bool i2cPresent(uint8_t addr) { Wire.beginTransmission(addr); return Wire.endTransmission() == 0; }
uint8_t oledAddr = 0;
volatile bool i2cStop = false;                    // about to restart: leave these wires alone
ScreenPush scr;
void compassInit();
// Frees the wires if a chip is stuck half way through a message, then (re)starts them.
// Done at every power-up too: restarting in the middle of a message used to leave the screen frozen on its last picture.
void i2cFree() {
  Wire.end();
  pinMode(PIN_SDA, INPUT_PULLUP);
  pinMode(PIN_SCL, OUTPUT_OPEN_DRAIN); digitalWrite(PIN_SCL, HIGH);
  for (int i = 0; i < 18; i++) { digitalWrite(PIN_SCL, LOW); delayMicroseconds(6); digitalWrite(PIN_SCL, HIGH); delayMicroseconds(6); }
  pinMode(PIN_SDA, OUTPUT_OPEN_DRAIN); digitalWrite(PIN_SDA, LOW); delayMicroseconds(6);     // a clean STOP
  digitalWrite(PIN_SCL, HIGH); delayMicroseconds(6); digitalWrite(PIN_SDA, HIGH); delayMicroseconds(6);
  Wire.begin(PIN_SDA, PIN_SCL);
}
bool i2cStuck() {                                 // is a chip holding the wires down?
  pinMode(PIN_SDA, INPUT_PULLUP); pinMode(PIN_SCL, INPUT_PULLUP); delayMicroseconds(50);
  return digitalRead(PIN_SDA) == LOW || digitalRead(PIN_SCL) == LOW;
}
bool oledDim = false;                             // turned down for the night
bool oledStart() {
  uint8_t a = i2cPresent(0x3C) ? 0x3C : (i2cPresent(0x3D) ? 0x3D : 0);
  if (!a || !oled.begin(SSD1306_SWITCHCAPVCC, a, false, false)) return false;
  haveOled = true; oledAddr = a; oledDim = false; scr.forget();
  return true;
}
void oledSend() {                                 // show the picture: only what changed goes over the wires
  if (!haveOled || i2cStop) return;
  Wire.setClock(400000);
  scr.push(oled.getBuffer(), [](const uint8_t* d, int n) -> bool { Wire.beginTransmission(oledAddr); Wire.write(d, n); return Wire.endTransmission() == 0; });
}
void i2cHealthTick() {                           // once per screen frame: is the screen still answering?
  static uint8_t fails = 0;
  if (!haveOled || !oledAddr) return;
  if (i2cPresent(oledAddr)) { fails = 0; return; }
  if (++fails >= 3) { fails = 0; i2cFree(); oledStart(); compassInit(); }
}
// Restart without leaving anything half done: screen and compass first, then the motors.
void safeRestart(uint32_t ms) { delay(ms); i2cStop = true; motorsHush = true; delay(300); ESP.restart(); }

// ------------------------------------------------------------------ compass chip
void compassInit() {
  if (i2cPresent(0x0D)) { compassAddr = 0x0D; i2cWrite(0x0D, 0x0B, 0x01); i2cWrite(0x0D, 0x09, 0x1D); }
  else if (i2cPresent(0x1E)) { compassAddr = 0x1E; i2cWrite(0x1E, 0x00, 0x70); i2cWrite(0x1E, 0x01, 0x20); i2cWrite(0x1E, 0x02, 0x00); }
  else if (i2cPresent(0x2C)) { compassAddr = 0x2C; i2cWrite(0x2C, 0x0B, 0x08); i2cWrite(0x2C, 0x0A, 0xCF); delay(10); }
}
bool compassRead(int16_t& x, int16_t& y) {
  if (!compassAddr) return false;
  uint8_t b[6];
  Wire.beginTransmission(compassAddr);
  Wire.write(compassAddr == 0x0D ? 0x00 : compassAddr == 0x2C ? 0x01 : 0x03);
  if (Wire.endTransmission(false) != 0) return false;
  if (Wire.requestFrom((int)compassAddr, 6) != 6) return false;
  for (int i = 0; i < 6; i++) b[i] = Wire.read();
  if (compassAddr == 0x0D || compassAddr == 0x2C) { x = (int16_t)(b[0] | (b[1] << 8)); y = (int16_t)(b[2] | (b[3] << 8)); }
  else { x = (int16_t)((b[0] << 8) | b[1]); y = (int16_t)((b[4] << 8) | b[5]); }
  return true;
}

// ---- calibrating (Setup > Set north > Recalibrate): the arm parks, the lights go out, and the case is turned one full circle.
// It finishes when it has really seen a full turn. See compass.h for the math.
#define PARK_PAN  90.0
#define PARK_TILT 60.0
bool ringHush = false;                            // light ring off: its current is a small magnet right next to the compass
bool calRunning = false; int calRes = 0;          // result of the last one: 1 saved, 2 no full turn, 3 uneven (metal or magnets), 4 turned the other way, 5 no compass
static CompCalib* calD = nullptr;
static int calPhase = 0; static uint32_t calT = 0;
uint32_t calMsgUntil = 0; char calMsg[24] = "", calMsg2[24] = "";
void calSay(const char* a, const char* b, uint32_t ms = 4000) { strlcpy(calMsg, a, sizeof calMsg); strlcpy(calMsg2, b, sizeof calMsg2); calMsgUntil = millis() + ms; }
int calPercent() { return calRunning && calD && calPhase == 2 ? calD->percent() : 0; }
// Parked means really standing at the parking spot. (Before, a check could begin before the arm had even set off. And right
// after power-up the arm may still be on its way to where it was told to be, so the checks also wait a moment.)
bool armParked() { return fabs(panPhys - PARK_PAN) < 1 && fabs(tiltPhys - PARK_TILT) < 1 && !armBusy && millis() - lastServoMove > 300; }
void park() { parkActive = true; setGoal(PARK_PAN, PARK_TILT, 0, 0, millis()); }
void quiet(bool on) { motorsHush = on; ringHush = on; }

int ncState = 0; bool ncSave = false;             // the north check, below
enum { NC_IDLE, NC_PARK, NC_SETTLE, NC_READ };
float turnAsk = NAN; uint32_t turnUntil = 0;      // "was I turned?": how far the compass says, and how long the screen asks
bool cmpUnsure = false;                           // something magnetic is too close to tell
float seenHead = 0, seenMag = 0;                  // the last quiet reading

void calStop(int res) {
  if (calRunning) { calRunning = false; parkActive = false; quiet(false); }
  if (calD) { free(calD); calD = nullptr; }
  calRes = res;
}
void calStartNow() {
  if (calRunning || ncState != NC_IDLE) return;
  if (!compassAddr) compassInit();
  if (!compassAddr) { calSay("No compass", "found"); calRes = 5; return; }
  calD = (CompCalib*)malloc(sizeof(CompCalib));
  if (!calD) { calSay("Busy.", "Try again"); calRes = 2; return; }
  calD->begin(); calRunning = true; calPhase = 0; calT = millis(); calRes = 0; turnAsk = NAN; calMsgUntil = 0; park();
}
void calTick() {
  if (!calRunning) return;
  if (calPhase == 0) { if ((armParked() && millis() - calT > 1500) || millis() - calT > 15000) { quiet(true); calPhase = 1; calT = millis(); } return; }
  if (calPhase == 1) { if (millis() - calT > 500) { calPhase = 2; calT = millis(); } return; }
  static uint32_t last = 0; if (millis() - last < 40) return; last = millis();
  int16_t x, y; if (!i2cStop && compassRead(x, y)) calD->add(x, y);
  if (!calD->done && millis() - calT < 90000) return;
  static bool flipped = false;                    // said "wrong way" once already
  if (!calD->done) { calStop(2); calSay("No full turn.", "Try again"); return; }
  CompFit f = compFit(calD->x, calD->y, calD->n, true); int sg = calD->sign();
  if (!f.ok || f.rough > 0.12f) { calStop(3); calSay("Too uneven.", "Try elsewhere"); return; }
  if (CAL.valid && CAL.sign != sg && !flipped) { flipped = true; calStop(4); calSay("Wrong way.", "Go clockwise"); return; }   // twice the same way in a row: believe it
  flipped = false;
  CAL.offX = f.ox; CAL.offY = f.oy; CAL.sclX = 1 / f.rx; CAL.sclY = 1 / f.ry; CAL.sign = sg; CAL.rough = f.rough;
  CAL.valid = true; CAL.haveNorth = false; driftNow = NAN; cmpUnsure = false;      // headings changed meaning: north has to be saved again
  saveCal(); calStop(1); calSay("Saved.", "Now set north", 6000);
}

// ---- the parked compass check: was the case turned since north was saved?
// The motors carry magnets and the light ring's current is one too, so the compass is read only with the arm in one fixed
// spot, the motors resting and the lights off: once at power-up, when north is saved, and when the app asks.
// It never changes the aim by itself. If the case looks turned, the screen and the app ask, and one press fixes it.
uint32_t ncT = 0; static CompRead ncR;
void startNorthCheck(bool save) {
  if (calRunning) return;
  if (!compassAddr) compassInit();
  if (!CAL.valid || !compassAddr) { if (save) { CAL.haveNorth = false; saveCal(); } return; }   // no usable compass: "Set north" alone decides
  if (!save && !CAL.haveNorth) return;            // nothing to compare with yet
  ncSave = save; ncState = NC_PARK; ncT = millis(); park();
}
void northResult() {
  float h, mag, shake;
  if (!ncR.result(CAL.offX, CAL.offY, CAL.sclX, CAL.sclY, CAL.sign, &h, &mag, &shake)) { if (ncSave) { CAL.haveNorth = false; saveCal(); } driftNow = NAN; return; }
  seenHead = h; seenMag = mag; cmpUnsure = false; turnAsk = NAN;
  if (ncSave || CAL.ref != 25) {                  // north was just saved (or was saved by the old method, which can't be compared): remember this reading
    CAL.haveNorth = true; CAL.h0 = h; CAL.m0 = mag; CAL.ref = 25; driftNow = 0; saveCal(); return;
  }
  driftNow = cWrap(h - CAL.h0);
  int v = turnVerdict(driftNow, mag, CAL.m0, shake);
  if (v == TURN_YES) { turnAsk = driftNow; turnUntil = millis() + 45000; }
  cmpUnsure = v == TURN_UNSURE;
}
void northCheckTick() {
  if (ncState == NC_IDLE) return;
  if (ncState == NC_PARK) { if ((armParked() && millis() - ncT > 1500) || millis() - ncT > 15000) { quiet(true); ncState = NC_SETTLE; ncT = millis(); } return; }
  if (ncState == NC_SETTLE) { if (millis() - ncT > 900) { ncState = NC_READ; ncT = millis(); ncR.begin(); } return; }
  static uint32_t last = 0; if (millis() - last >= 33) { last = millis(); int16_t x, y; if (!i2cStop && compassRead(x, y)) ncR.add(x, y); }
  if (millis() - ncT < 2500) return;
  northResult();
  ncState = NC_IDLE; parkActive = false; quiet(false);
}
// The answer to "was I turned?" (the button means yes; the app has both).
void turnAnswer(bool yes) {
  if (isnan(turnAsk)) return;
  if (yes) { S.northOff = (int)lround(nrm180(S.northOff + turnAsk)); saveSettings(); calSay("Aim fixed", "", 2500); }
  CAL.h0 = seenHead; CAL.m0 = seenMag; saveCal();  // either way, this is how it stands now
  turnAsk = NAN; driftNow = 0;
}
void saveNorthNow(bool keepAim) {
  // keepAim (set north with the lights): the arm is right as it is now. Otherwise ("by hand"): the case's north light is facing north.
  if (!keepAim) S.northOff = 0;
  saveSettings(); turnAsk = NAN; cmpUnsure = false;
  startNorthCheck(true);
}

double corrUse() { return (TG.kind == K_FREE && TG.caseRel) ? 0 : nrm(S.northOff); }   // line-up tests measure from the case itself

// ------------------------------------------------------------------ what to aim at
void placeAim(double lat, double lon, double* az, double* miles) {   // bearing and distance from the pointer to a spot on the ground
  double p1 = S.lat * D2R, p2 = lat * D2R, dl = (lon - S.lon) * D2R;
  *az = nrm(atan2(sin(dl) * cos(p2), cos(p1) * sin(p2) - sin(p1) * cos(p2) * cos(dl)) * R2D);
  double a = pow(sin((p2 - p1) / 2), 2) + cos(p1) * cos(p2) * pow(sin(dl / 2), 2);
  *miles = 2 * 3958.8 * asin(sqrt(a));
}
void homeAim(double* az, double* miles) { *az = 0; *miles = 0; if (nPlc > 0) placeAim(PLC[0].lat, PLC[0].lon, az, miles); }   // the first place
bool targetPlaceAim(const Target& t, double* az, double* miles) {
  int i = placeIndex(t.pid); if (i < 0) return false;
  placeAim(PLC[i].lat, PLC[i].lon, az, miles); return true;
}
bool resolveTarget(const Target& t, double ms, double* az, double* alt) {
  switch (t.kind) {
    case K_ISS: {
      if (!ISS.ok) return false;
      IssState s = issState(ISS, ms, S.lat, S.lon);
      *az = s.az; *alt = s.el; return true;
    }
    case K_SAT: { IssState s = issState(t.el, ms, S.lat, S.lon); *az = s.az; *alt = s.el; return true; }
    case K_BODY: bodyHz(t.body, ms, S.lat, S.lon, az, alt); return true;
    case K_EQ: eqToHz(t.ra, t.dec, 0, ms, S.lat, S.lon, az, alt); return true;
    case K_HOME: { double mi; if (nPlc < 1) return false; homeAim(az, &mi); *alt = 2; return true; }
    case K_PLACE: { double mi; if (!targetPlaceAim(t, az, &mi)) return false; *alt = 2; return true; }
    default: {
      double dt = (t.t0 > 0) ? clampd((ms - t.t0) / 1000.0, 0, 8) : 0;    // a satellite: carried forward up to 8 s between updates
      *az = nrm(t.az + t.vaz * dt); *alt = clampd(t.alt + t.valt * dt, -5, 90); return true;
    }
  }
}
void setTargetIss() { TG = Target(); }
void setTargetHome() { if (nPlc < 1) return; TG = Target(); TG.kind = K_HOME; strlcpy(TG.name, PLC[0].name, sizeof TG.name); }
void setTargetPlace(int i) { TG = Target(); TG.kind = K_PLACE; strlcpy(TG.pid, PLC[i].id, sizeof TG.pid); strlcpy(TG.name, PLC[i].name, sizeof TG.name); }
void setTargetBody(int id) { TG = Target(); TG.kind = K_BODY; TG.body = id; strlcpy(TG.name, BODY_NAME[id], sizeof TG.name); }

void cycleTarget() {
  // ISS first, then every enabled planet or the Moon that is above the horizon right now, then your places
  int list[24]; int n = 0;
  list[n++] = -1;
  double ms = nowMs(), az, alt;
  for (int i = 0; i < 6; i++) {
    if (!S.cyc[i]) continue;
    bodyHz(CYC_ID[i], ms, S.lat, S.lon, &az, &alt);
    if (alt > 0) list[n++] = CYC_ID[i];
  }
  for (int i = 0; i < nPlc; i++) list[n++] = i ? -100 - i : -2;  // the first place, then the others
  int cur = -1000;
  if (TG.kind == K_ISS) cur = -1;
  else if (TG.kind == K_HOME) cur = -2;
  else if (TG.kind == K_PLACE) { int pi = placeIndex(TG.pid); if (pi >= 0) cur = pi ? -100 - pi : -2; }
  else if (TG.kind == K_BODY) cur = TG.body;
  int idx = -1;
  for (int i = 0; i < n; i++) if (list[i] == cur) idx = i;
  idx = (idx + 1) % n;
  if (list[idx] == -1) setTargetIss();
  else if (list[idx] == -2) setTargetHome();
  else if (list[idx] <= -101) setTargetPlace(-100 - list[idx]);
  else setTargetBody(list[idx]);
}

// ------------------------------------------------------------------ finding the next visible ISS pass, a slice at a time
struct PassSearch { bool running = false; double t0 = 0, t = 0, passStart = 0, maxEl = 0, maxT = 0; bool inPass = false; uint32_t lastDone = 0; } passSrch;

void passSearchTick(double ms) {
  if (!ISS.ok || !timeOk()) return;
  if (!passSrch.running) {
    if (passSrch.lastDone && millis() - passSrch.lastDone < 60000) return;
    passSrch.running = true; passSrch.t0 = ms; passSrch.t = ms; passSrch.inPass = false; passSrch.maxEl = -90;
  }
  uint32_t us0 = micros();
  for (int i = 0; i < 80 && passSrch.running && micros() - us0 < 4000; i++) {      // a slice at a time (at most 4 ms)
    IssState s = issState(ISS, passSrch.t, S.lat, S.lon);
    if (s.el > 10) {
      if (!passSrch.inPass) { passSrch.inPass = true; passSrch.passStart = passSrch.t; passSrch.maxEl = s.el; passSrch.maxT = passSrch.t; }
      else if (s.el > passSrch.maxEl) { passSrch.maxEl = s.el; passSrch.maxT = passSrch.t; }
    } else if (passSrch.inPass) {
      passSrch.inPass = false;
      if (passSrch.passStart > passSrch.t0) {
        double sa, sz; bodyHz(B_SUN, passSrch.maxT, S.lat, S.lon, &sz, &sa);
        IssState sm = issState(ISS, passSrch.maxT, S.lat, S.lon);
        if (sa < -6 && issSunlit(passSrch.maxT, sm)) { nextVisibleStart = passSrch.passStart; passSrch.running = false; passSrch.lastDone = millis(); return; }
      }
    }
    passSrch.t += 30000;
    if (passSrch.t > passSrch.t0 + 86400000.0) { nextVisibleStart = 0; passSrch.running = false; passSrch.lastDone = millis(); }
  }
}

// ------------------------------------------------------------------ waiting for something that isn't up
// Below the horizon the arm waits, low and still, aimed at the spot where the target will come up. (It used to chase the
// space station around under the ground, which woke the motors about 6,000 times a day.)
double passAppears();                                         // (screen.h)
double waitKeep = NAN;                                        // where it is waiting now
double waitAz(const Target& t, double ms, double az) {
  static double keepFor = 0;
  double id = t.kind * 1000.0 + t.body + t.ra * 1e-3 + t.dec * 1e-6 + t.el.epoch * 1e-9 + t.el.ma;
  if (t.kind == K_SAT && t.riseAz >= 0) return t.riseAz;
  if (t.kind == K_ISS || t.kind == K_SAT) {
    if (t.kind == K_ISS && nextVisibleStart > ms) { static double key = -1, a = 0; if (key != nextVisibleStart) { key = nextVisibleStart; a = issState(ISS, passAppears(), S.lat, S.lon).az; } waitKeep = a; keepFor = id; return a; }
    if (!isnan(waitKeep) && keepFor == id) return waitKeep;   // no pass worth waiting for yet: stay put
    double a, e; anglesFor(panPhys, tiltPhys, &a, &e); waitKeep = nrm(a + corrUse()); keepFor = id; return waitKeep;
  }
  double dec; if (t.kind == K_BODY) dec = bodyEq(t.body, ms).dec; else if (t.kind == K_EQ) dec = t.dec; else return az;
  double c = sin(dec * D2R) / cos(S.lat * D2R);               // where on the eastern horizon something that far north or south comes up
  return fabs(c) < 1 ? acos(c) * R2D : az;
}

// ------------------------------------------------------------------ one second of thinking
void thinkTick() {
  static uint32_t last = 0;
  if (millis() - last < 250) return;
  last = millis();
  if (!timeOk()) { tgtOk = false; return; }
  double ms = nowMs(), az;
  bodyHz(B_SUN, ms, S.lat, S.lon, &az, &sunAlt);
  issNowOk = ISS.ok;
  if (ISS.ok) issNow = issState(ISS, ms, S.lat, S.lon);
  takeover = false;
  Target use = TG;
  if (TG.kind != K_FREE && ISS.ok && issNow.el > 0 && sunAlt < -6 && issSunlit(ms, issNow)) { takeover = true; use = Target(); }
  tgtOk = resolveTarget(use, ms, &tgtAz, &tgtAlt);
  if (tgtOk) {
    double cu = corrUse(); bool waiting = tgtAlt < 0;
    if (waiting) tgtAz = waitAz(use, ms, tgtAz); else waitKeep = NAN;
    servoFor(nrm(tgtAz - cu), tgtAlt, &wantPan, &wantTilt);
    double az2, alt2, p2, t2;                                // one second later: how fast is it moving?
    if (!waiting && resolveTarget(use, ms + 1000, &az2, &alt2)) {
      servoFor(nrm(az2 - cu), alt2, &p2, &t2);
      wantVP = p2 - wantPan; wantVT = t2 - wantTilt;
      if (fabs(wantVP) > 20 || fabs(wantVT) > 20) wantVP = wantVT = 0;   // it is about to cross to the other half of the sky
    } else wantVP = wantVT = 0;
    wantAt = millis();
  }
}

// Hand the goal to the motor task (it does the moving, see motion.h).
void motionGoalTick() {
  if (parkActive) setGoal(PARK_PAN, PARK_TILT, 0, 0, millis());
  else setGoal(wantPan, wantTilt, tgtOk ? wantVP : 0, tgtOk ? wantVT : 0, wantAt);
}

// ------------------------------------------------------------------ ring
int ledForAz(double azDev) {
  int i = ((int)floor(nrm(azDev) / 15.0 + 0.5)) % NUM_LEDS;
  return ((i * RING_DIR + RING_ZERO) % NUM_LEDS + NUM_LEDS) % NUM_LEDS;
}
void setLed(int i, int r, int g, int b, double a) {
  a = clampd(a, 0.05, 1.0) * RING_MAX;
  ring.setPixelColor(i, ring.Color((uint8_t)(r * a), (uint8_t)(g * a), (uint8_t)(b * a)));
}
void ringTick() {
  static uint32_t last = 0, sent[NUM_LEDS], sentAt = 0; static double glow = 0, share = 1;
  if (millis() - last < 40) return;
  last = millis();
  if (ringHush) { ring.clear(); }                             // lights off while the compass is read
  else {
    double br = (sunAlt < -6 ? S.bn : S.bd) / 100.0;
    double ms = nowMs();
    double mins = (nextVisibleStart > ms) ? (nextVisibleStart - ms) / 60000.0 : 1e9;
    bool alert = S.alert && !takeover && mins <= S.lead && TG.kind != K_FREE;
    double period = mins <= 3 ? 1000 : 3000;
    double pulse = alert ? 0.25 + 0.75 * (0.5 - 0.5 * cos(2 * M_PI * fmod(millis(), period) / period)) : 0;
    // The amber light rides along with the arm while it swings, then settles on the nearest light.
    double aAz, aAlt; anglesFor(panPhys, tiltPhys, &aAz, &aAlt);
    bool swinging = armBusy || slewing();
    double spot = swinging ? aAz : (tgtOk ? round(nrm(tgtAz - corrUse()) / 15.0) * 15.0 : aAz);
    static double at = 0; at = nrm(at + nrm180(spot - at) * 0.35);
    if (!swinging && fabs(nrm180(spot - at)) < 1) at = nrm(spot);
    double wantGlow = !tgtOk ? 0 : (tgtAlt >= 0 || parkActive ? 1 : 0.35);        // dim while it waits for something to come up
    glow += (wantGlow - glow) * 0.12;
    int northLed = ledForAz(nrm(0 - corrUse()));
    for (int i = 0; i < NUM_LEDS; i++) {
      double r = 110, g = 120, b = 140, a = fmax(0.14, 0.22 * br);
      if (alert) { r = 255; g = 170; b = 40; a = pulse * br; }
      double w = 1 - fabs(nrm180(((i - RING_ZERO) * RING_DIR) * 15.0 - at)) / 15.0;   // how much of the amber spot falls on this light
      if (i == northLed) { r = 255; g = 40; b = 30; a = br; if (w > 0.5 && glow > 0.6) g = 120; }
      else if (w > 0) { double k = w * glow; r += (255 - r) * k; g += (170 - g) * k; b += (40 - b) * k; a += (br - a) * k; }
      setLed(i, (int)r, (int)g, (int)b, a);
    }
    // power budget: keep the whole ring under LED_MA_MAX, and lower still while a motor is working (down fast, back up gently)
    uint32_t sum = 0;
    for (int i = 0; i < NUM_LEDS; i++) { uint32_t c = ring.getPixelColor(i); sum += ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255); }
    double mA = sum * 20.0 / 255.0, cap = motorsOn ? LED_MA_MOVING : LED_MA_MAX, k = mA > cap ? cap / mA : 1;
    share = k < share ? k : share + (k - share) * 0.06;
    if (share < 0.999) for (int i = 0; i < NUM_LEDS; i++) { uint32_t c = ring.getPixelColor(i); ring.setPixelColor(i, ring.Color((uint8_t)(((c >> 16) & 255) * share), (uint8_t)(((c >> 8) & 255) * share), (uint8_t)((c & 255) * share))); }
  }
  bool same = millis() - sentAt < 1000;                       // nothing new to show: leave the lights alone (but freshen them once a second)
  for (int i = 0; i < NUM_LEDS && same; i++) if (ring.getPixelColor(i) != sent[i]) same = false;
  if (same) return;
  for (int i = 0; i < NUM_LEDS; i++) sent[i] = ring.getPixelColor(i);
  sentAt = millis(); ring.show();
}

// ------------------------------------------------------------------ OLED (all of it lives in screen.h)
#include "screen.h"

// ------------------------------------------------------------------ web
String stateJson() {
  double azDev, alt, pan, tilt;
  anglesFor(panPhys, tiltPhys, &azDev, &alt);
  double cu = corrUse();
  servoFor(nrm(azDev + cu), alt, &pan, &tilt);      // report in true-north terms, like the page expects
  const char* mode = takeover ? "takeover" : (TG.kind == K_FREE ? "manual" : "auto");
  bool btn = digitalRead(PIN_BTN) == LOW;
  char b[900];
  const char* rs = rstWhy == ESP_RST_BROWNOUT ? "brownout" : (rstWhy == ESP_RST_PANIC || rstWhy == ESP_RST_INT_WDT || rstWhy == ESP_RST_TASK_WDT || rstWhy == ESP_RST_WDT) ? "crash" : "ok";
  char dr[16]; if (isnan(driftNow)) strcpy(dr, "null"); else snprintf(dr, sizeof dr, "%.1f", (double)driftNow);
  char tr[16]; if (isnan(turnAsk)) strcpy(tr, "null"); else snprintf(tr, sizeof tr, "%.0f", (double)turnAsk);
  // compass: 0 none, 1 needs calibrating, 2 needs north saved, 3 ready, 4 something magnetic is too close
  int cs = !compassAddr ? 0 : !CAL.valid ? 1 : !CAL.haveNorth ? 2 : cmpUnsure ? 4 : 3;
  snprintf(b, sizeof b, "{\"ver\":%d,\"turn\":%s,\"cmp\":%d,\"cq\":%d,\"cal\":%d,\"calRes\":%d,\"chk\":%s,\"otaPct\":%d,\"mem\":%u,\"blk\":%u,\"clk\":%s,\"rl\":%s,\"ota\":%d,\"otaErr\":\"%s\",\"drift\":%s,\"pan\":%.1f,\"tilt\":%.1f,\"az\":%.1f,\"alt\":%.1f,\"target\":\"%s\",\"mode\":\"%s\",\"iss\":%s,\"moving\":%s,\"btn\":%s,\"presses\":%lu,\"rst\":\"%s\",\"dips\":%lu,\"up\":%lu,\"rssi\":%d}",
           FW_VER, tr, cs, CAL.rough < 0 ? -1 : (int)lround(CAL.rough * 100), calRunning ? calPercent() : -1, calRes, ncState != NC_IDLE ? "true" : "false", (int)otaPct,
           (unsigned)(ESP.getFreeHeap() / 1024), (unsigned)(heap_caps_get_largest_free_block(MALLOC_CAP_8BIT) / 1024), timeOk() ? "true" : "false", rlUp ? "true" : "false", (int)otaState, jescape(otaErr).c_str(), dr, pan, tilt, nrm(azDev + cu), alt, jescape(takeover ? "Space Station" : TG.name).c_str(), mode, ISS.ok ? "true" : "false",
           slewing() ? "true" : "false", btn ? "true" : "false", (unsigned long)btnPresses, rs, (unsigned long)powerDips, (unsigned long)(millis() / 1000), (int)WiFi.RSSI());
  return String(b);
}
String settingsJson() {
  String j = "{";
  j += "\"lat\":" + String(S.lat, 5) + ",\"lon\":" + String(S.lon, 5);
  j += ",\"place\":\"" + jescape(S.place) + "\"";
  j += ",\"lead\":" + String(S.lead) + ",\"alert\":" + (S.alert ? "true" : "false");
  j += ",\"bd\":" + String(S.bd) + ",\"bn\":" + String(S.bn);
  j += ",\"cycle\":{";
  for (int i = 0; i < 6; i++) { j += "\""; j += CYC_KEY[i]; j += "\":"; j += S.cyc[i] ? "true" : "false"; if (i < 5) j += ","; }
  j += "},\"red\":\"" + jescape(S.red) + "\"";
  j += String(",\"panRev\":") + (S.panRev ? "true" : "false") + ",\"tiltRev\":" + (S.tiltRev ? "true" : "false") + ",\"useCompass\":" + (S.useCompass ? "true" : "false") + ",\"restServos\":" + (S.restServos ? "true" : "false") + ",\"armSpeed\":" + String(S.armSpeed);
  j += ",\"panTrim\":" + String(S.panTrim) + ",\"tiltTrim\":" + String(S.tiltTrim) + ",\"tiltLevel\":" + String(S.tiltLevel) + ",\"northOff\":" + String(S.northOff) + "}";
  return j;
}

String placesJson() {
  String j = "{\"places\":[";
  for (int i = 0; i < nPlc; i++) {
    if (i) j += ",";
    char b[48]; snprintf(b, sizeof b, "\"lat\":%.5f,\"lon\":%.5f", PLC[i].lat, PLC[i].lon);
    bool ph = fsOk && LittleFS.exists(String("/ph_") + PLC[i].id + ".txt");
    j += String("{\"id\":\"") + PLC[i].id + "\",\"name\":\"" + jescape(PLC[i].name) + "\"," + b + ",\"photo\":" + (ph ? "true" : "false") + "}";
  }
  return j + (nPlc ? "]}" : "],\"fresh\":true}");              // empty: a phone that kept the list may send it
}
void handlePlaces() {
  if (server.method() == HTTP_POST) {
    String body = server.arg("plain");
    Place nw[MAX_PLACES]; int n = 0, pos = 0;
    while (pos < (int)body.length() && n < MAX_PLACES) {
      int e = body.indexOf('\n', pos); if (e < 0) e = body.length();
      String ln = body.substring(pos, e); pos = e + 1; ln.trim();
      int a = ln.indexOf('|'), b = ln.indexOf('|', a + 1), c = ln.indexOf('|', b + 1);
      if (a < 1 || b < 0 || c < 0) continue;
      String id = ln.substring(0, a), nm = ln.substring(a + 1, b);
      if (!okId(id.c_str())) continue;
      bool dup = false; for (int i = 0; i < n; i++) if (!strcmp(nw[i].id, id.c_str())) dup = true;
      if (dup) continue;
      strlcpy(nw[n].id, id.c_str(), sizeof nw[n].id);
      int k = 0; for (unsigned i = 0; i < nm.length() && k < (int)sizeof nw[n].name - 1; i++) { char ch = nm[i]; if (ch == '"' || ch == '\\' || ch == '<' || ch == '>' || ch == '|') continue; nw[n].name[k++] = ch; }
      nw[n].name[k] = 0; if (!k) strcpy(nw[n].name, "Place");
      double la = ln.substring(b + 1, c).toDouble(), lo = ln.substring(c + 1).toDouble();
      nw[n].lat = la < -90 ? -90 : (la > 90 ? 90 : la); nw[n].lon = lo < -180 ? -180 : (lo > 180 ? 180 : lo);
      n++;
    }
    if (n < 1) { server.send(400, "application/json", placesJson()); return; }     // a garbled message must never wipe the list
    if (fsOk) for (int i = 0; i < nPlc; i++) {              // forget photos of places that were removed
      bool keep = false; for (int j = 0; j < n; j++) if (!strcmp(PLC[i].id, nw[j].id)) keep = true;
      if (!keep) LittleFS.remove(String("/ph_") + PLC[i].id + ".txt");
    }
    for (int i = 0; i < n; i++) PLC[i] = nw[i];
    nPlc = n; placesSave();
    if (TG.kind == K_HOME) strlcpy(TG.name, PLC[0].name, sizeof TG.name);
    else if (TG.kind == K_PLACE) { int pi = placeIndex(TG.pid); if (pi < 0) setTargetIss(); else strlcpy(TG.name, PLC[pi].name, sizeof TG.name); }
  }
  server.send(200, "application/json", placesJson());
}
void handlePhoto() {
  String id = server.arg("id");
  if (!fsOk || !okId(id.c_str()) || placeIndex(id.c_str()) < 0) { server.send(404, "text/plain", "no"); return; }
  String path = String("/ph_") + id + ".txt";
  if (server.method() == HTTP_POST) {
    String b = server.arg("plain");
    if (b.length() == 0) { LittleFS.remove(path); server.send(200, "text/plain", "ok"); return; }
    if (b.length() > 30000 || !b.startsWith("data:image/jpeg;base64,")) { server.send(400, "text/plain", "bad photo"); return; }
    File f = LittleFS.open(path, "w");
    if (!f) { server.send(500, "text/plain", "cannot save"); return; }
    f.print(b); f.close();
    server.send(200, "text/plain", "ok"); return;
  }
  File f = LittleFS.open(path, "r");
  if (!f) { server.send(404, "text/plain", "none"); return; }
  server.sendHeader("Cache-Control", "no-cache");
  server.streamFile(f, "text/plain"); f.close();
}

const char MANIFEST[] PROGMEM = "{\"name\":\"Sky Pointer\",\"short_name\":\"Sky Pointer\",\"start_url\":\"/\",\"display\":\"standalone\",\"background_color\":\"#000000\",\"theme_color\":\"#000000\",\"icons\":[{\"src\":\"/icon.png\",\"sizes\":\"192x192\",\"type\":\"image/png\",\"purpose\":\"any\"}]}";
void handleIcon() {
  server.sendHeader("Cache-Control", "max-age=86400");
  server.send_P(200, "image/png", (const char*)ICON_PNG, ICON_LEN);
}

void handleRoot() {
  server.sendHeader("Content-Encoding", "gzip");
  server.sendHeader("Cache-Control", "no-cache");
  server.send_P(200, "text/html", (const char*)PAGE_GZ, PAGE_GZ_LEN);
}
void handleState() { server.send(200, "application/json", stateJson()); }
void handleIss() {
  if (!ISS.ok) { server.send(200, "application/json", "{\"ok\":false}"); return; }
  char b[220];
  snprintf(b, sizeof b, "{\"ok\":true,\"inc\":%.5f,\"raan\":%.5f,\"ecc\":%.7f,\"argp\":%.5f,\"ma\":%.5f,\"n\":%.8f,\"epoch\":%.0f}",
           ISS.inc, ISS.raan, ISS.ecc, ISS.argp, ISS.ma, ISS.n, ISS.epoch);
  server.send(200, "application/json", b);
}
void handleSettings() {
  if (server.method() == HTTP_POST) {
    String b = server.arg("plain");
    double v; bool f; char buf[56];
    bool locChanged = false;
    if (jnum(b, "lat", v)) { S.lat = clampd(v, -90, 90); locChanged = true; }
    if (jnum(b, "lon", v)) { S.lon = clampd(v, -180, 180); locChanged = true; }
    if (jstr(b, "place", buf, sizeof buf)) { strlcpy(S.place, buf, sizeof S.place); if (strncmp(buf, "Demo", 4) != 0 && strncmp(buf, "Not set", 7) != 0) S.locSet = true; }
    if (jnum(b, "lead", v)) S.lead = (int)clampd(v, 1, 60);
    if (jbool(b, "alert", f)) S.alert = f;
    if (jnum(b, "bd", v)) S.bd = (int)clampd(v, 5, 100);
    if (jnum(b, "bn", v)) S.bn = (int)clampd(v, 5, 100);
    for (int i = 0; i < 6; i++) if (jbool(b, CYC_KEY[i], f)) S.cyc[i] = f;
    if (jstr(b, "red", buf, sizeof buf)) strlcpy(S.red, buf, sizeof S.red);
    if (jbool(b, "panRev", f)) S.panRev = f;
    if (jbool(b, "useCompass", f)) { S.useCompass = f; if (!f) { turnAsk = NAN; cmpUnsure = false; } }
    if (jbool(b, "tiltRev", f)) S.tiltRev = f;
    if (jbool(b, "restServos", f)) S.restServos = f;
    if (jnum(b, "armSpeed", v)) S.armSpeed = (int)clampd(v, 30, 300);
    if (jnum(b, "panTrim", v)) S.panTrim = (int)clampd(v, -45, 45);
    if (jnum(b, "tiltTrim", v)) S.tiltTrim = (int)clampd(v, -45, 45);
    if (jnum(b, "tiltLevel", v)) S.tiltLevel = (int)clampd(v, -20, 20);
    if (jnum(b, "northOff", v)) S.northOff = (int)lround(nrm180(v));
    (void)locChanged;
    saveSettings();
    passSrch.lastDone = 0; passSrch.running = false; nextVisibleStart = 0;     // location may have changed: search again
  }
  server.send(200, "application/json", settingsJson());
}
void handlePoint() {
  String b = server.arg("plain");
  char kind[12] = "", id[16] = "", nm[32] = "";
  jstr(b, "kind", kind, sizeof kind);
  if (!strcmp(kind, "iss")) setTargetIss();
  else if (!strcmp(kind, "body")) {
    jstr(b, "id", id, sizeof id);
    int bid = bodyFromKey(id);
    if (bid >= 0) setTargetBody(bid);
  } else if (!strcmp(kind, "eq")) {
    double ra = 0, dec = 0; jnum(b, "ra", ra); jnum(b, "dec", dec);
    TG = Target(); TG.kind = K_EQ; TG.ra = ra; TG.dec = dec;
    if (jstr(b, "name", nm, sizeof nm)) strlcpy(TG.name, nm, sizeof TG.name); else strcpy(TG.name, "Sky object");
  } else if (!strcmp(kind, "home")) {
    setTargetHome();
  } else if (!strcmp(kind, "place")) {
    jstr(b, "id", id, sizeof id);
    int pi = placeIndex(id);
    if (pi >= 0) setTargetPlace(pi);
  } else if (!strcmp(kind, "sat")) {                        // a satellite: its orbit elements
    Target t; t.kind = K_SAT; IssEl& e = t.el;
    e.ok = jnum(b, "n", e.n) && jnum(b, "ecc", e.ecc) && jnum(b, "inc", e.inc) && jnum(b, "raan", e.raan) && jnum(b, "argp", e.argp) && jnum(b, "ma", e.ma) && jnum(b, "epoch", e.epoch);
    if (e.ok && e.n > 0.9 && e.n < 17.5 && e.ecc >= 0 && e.ecc < 0.9 && e.epoch > 1.5e12) {
      double ra = -1; if (jnum(b, "riseAz", ra) && ra >= 0) t.riseAz = nrm(ra);
      if (!jstr(b, "name", t.name, sizeof t.name)) strcpy(t.name, "Satellite");
      TG = t;
    }
  } else if (!strcmp(kind, "free")) {
    double az = 0, alt = 0; jnum(b, "az", az); jnum(b, "alt", alt);
    bool cr = false; jbool(b, "case", cr);
    TG = Target(); TG.kind = K_FREE; TG.az = nrm(az); TG.alt = clampd(alt, 0, 90); TG.caseRel = cr;
    double vaz = 0, valt = 0, ts = 0; jnum(b, "vaz", vaz); jnum(b, "valt", valt); jnum(b, "t", ts);   // a satellite: how fast it moves
    if (vaz != 0 || valt != 0) {
      TG.vaz = clampd(vaz, -10, 10); TG.valt = clampd(valt, -10, 10);
      TG.t0 = (timeOk() && ts > 1.7e12 && fabs(ts - nowMs()) < 10000) ? ts : nowMs();
    }
    if (!cr && jstr(b, "name", nm, sizeof nm) && nm[0]) strlcpy(TG.name, nm, sizeof TG.name);   // e.g. a satellite the app is following
    else strcpy(TG.name, cr ? "Line-up test" : "Hand control");
  }
  server.send(200, "application/json", stateJson());
}
// A second Wi-Fi (another house). Saved only inside the pointer, typed in from the app (Setup > Second Wi-Fi);
// the password never goes in this code, since the code and updates are public.
char w2s[33] = "", w2p[65] = "";
void wifi2Load() { prefs.begin("iss", true); strlcpy(w2s, prefs.getString("w2s", "").c_str(), sizeof w2s); strlcpy(w2p, prefs.getString("w2p", "").c_str(), sizeof w2p); prefs.end(); }
void handleWifi2() {
  if (server.method() == HTTP_POST) {
    String a = server.arg("ssid"), b = server.arg("pass");
    if (a.length() > 32 || b.length() > 64) { server.send(400, "application/json", "{\"ok\":false,\"why\":\"too long\"}"); return; }
    prefs.begin("iss", false); prefs.putString("w2s", a); prefs.putString("w2p", b); prefs.end(); wifi2Load();
  }
  String n = w2s; n.replace("\\", "\\\\"); n.replace("\"", "\\\"");
  server.send(200, "application/json", String("{\"ok\":true,\"ssid\":\"") + n + "\"}");
}
void handleTime() {                               // the app lends the phone's clock when internet time hasn't arrived yet
  double ms = 0; jnum(server.arg("plain"), "ms", ms);
  if (!timeOk() && ms > 1.7e12) { struct timeval tv; tv.tv_sec = (time_t)(ms / 1000); tv.tv_usec = (suseconds_t)(fmod(ms, 1000) * 1000); settimeofday(&tv, nullptr); }
  server.send(200, "application/json", String("{\"ok\":true,\"clk\":") + (timeOk() ? "true" : "false") + "}");
}
void handlePress() { cycleTarget(); server.send(200, "application/json", stateJson()); }
void handleCal() { if (server.hasArg("stop")) calStop(0); else calStartNow(); server.send(200, "application/json", String("{\"ok\":") + (calRunning || server.hasArg("stop") ? "true" : "false") + "}"); }
void handleCheck() { startNorthCheck(false); server.send(200, "application/json", String("{\"ok\":") + (ncState != NC_IDLE ? "true" : "false") + "}"); }
void handleTurned() { turnAnswer(server.hasArg("yes")); server.send(200, "application/json", stateJson()); }
void handleNorth() { saveNorthNow(server.hasArg("keep")); server.send(200, "application/json", String("{\"ok\":true,\"compass\":") + (CAL.valid ? "true" : "false") + "}"); }

const char UPDATE_FORM[] PROGMEM =
  "<!doctype html><meta name=viewport content='width=device-width,initial-scale=1'><body style='font-family:sans-serif;background:#111;color:#eee;padding:24px'>"
  "<h2>Update the pointer</h2><p>Choose the new .bin file and press Update. The pointer restarts by itself.</p>"
  "<form method=POST action=/update enctype=multipart/form-data><input type=file name=fw accept='.bin'><br><br>"
  "<button style='font-size:18px;padding:10px 20px'>Update</button></form></body>";

#include "relay.h"                                 // the online app reaches the pointer through this

void setupWeb() {
  server.on("/", HTTP_GET, handleRoot);
  server.on("/icon.png", HTTP_GET, handleIcon);
  server.on("/favicon.ico", HTTP_GET, handleIcon);
  server.on("/apple-touch-icon.png", HTTP_GET, handleIcon);
  server.on("/apple-touch-icon-precomposed.png", HTTP_GET, handleIcon);
  server.on("/manifest.json", HTTP_GET, []() { server.send_P(200, "application/manifest+json", MANIFEST); });
  server.on("/api/state", HTTP_GET, handleState);
  server.on("/api/iss", HTTP_GET, handleIss);
  server.on("/api/settings", HTTP_ANY, handleSettings);
  server.on("/api/point", HTTP_POST, handlePoint);
  server.on("/api/places", HTTP_ANY, handlePlaces);
  server.on("/api/photo", HTTP_ANY, handlePhoto);
  server.on("/api/press", HTTP_POST, handlePress);
  server.on("/api/compass/calibrate", HTTP_ANY, handleCal);
  server.on("/api/compass/check", HTTP_POST, handleCheck);
  server.on("/api/turned", HTTP_POST, handleTurned);
  server.on("/api/north", HTTP_ANY, handleNorth);
  server.on("/api/link", HTTP_GET, handleLink);
  server.on("/api/time", HTTP_POST, handleTime);
  server.on("/api/wifi2", HTTP_ANY, handleWifi2);
  server.on("/api/ota", HTTP_POST, handleOta);
  server.on("/update", HTTP_GET, []() { server.send_P(200, "text/html", UPDATE_FORM); });
  server.on("/update", HTTP_POST, []() {
    bool ok = !Update.hasError();
    server.send(200, "text/html", ok ? "<body style='font-family:sans-serif;background:#111;color:#eee;padding:24px'><h2>Updated. Restarting...</h2>" : "<h2>Update failed</h2>");
    if (ok) safeRestart(500);
  }, []() {
    HTTPUpload& up = server.upload();
    if (up.status == UPLOAD_FILE_START) Update.begin(UPDATE_SIZE_UNKNOWN);
    else if (up.status == UPLOAD_FILE_WRITE) { Update.write(up.buf, up.currentSize); esp_task_wdt_reset(); }
    else if (up.status == UPLOAD_FILE_END) Update.end(true);
  });
  server.onNotFound([]() { server.send(404, "text/plain", "Not found"); });
  server.begin();
}

// ------------------------------------------------------------------ button
void buttonTick() {
  static bool lastStable = false, lastRead = false;
  static uint32_t changedAt = 0;
  bool down = digitalRead(PIN_BTN) == LOW || digitalRead(PIN_BOOT) == LOW;
  if (down != lastRead) { lastRead = down; changedAt = millis(); }
  static uint32_t downAt = 0; static bool held = false;
  if (millis() - changedAt > 30 && down != lastStable) {
    lastStable = down;
    if (down) { btnPresses++; downAt = millis(); held = false; }
    else if (!held) {                                   // a short tap
      if (millis() < qrUntil) qrUntil = 0;              // tap closes the QR screen
      else if (calRunning) {}                             // hands are on the case: ignore a bump
      else if (!isnan(turnAsk) && millis() < turnUntil) turnAnswer(true);   // "was I turned?" - yes
      else cycleTarget();
    }
  }
  if (lastStable && !held && millis() - downAt > 1500) { held = true; qrUntil = millis() + 60000; }
}

// ------------------------------------------------------------------ setup and loop
void setup() {
  Serial.begin(115200);
  pinMode(PIN_BTN, INPUT_PULLUP);
  pinMode(PIN_BOOT, INPUT_PULLUP);
  if (i2cStuck()) i2cFree(); else Wire.begin(PIN_SDA, PIN_SCL);
  ring.begin(); ring.setBrightness(255); ring.clear(); ring.show();
  for (int i = 0; i < 6 && !oledStart(); i++) { delay(60); i2cFree(); }     // give a slow screen a few chances (oledTick keeps trying after that)
  compassInit();
  loadAll();
  placesLoad();
  loadTle();
  relayInit();                                     // the link code for the online app
  oledLogo(2000);                                   // the Gwaltney logo
  oledSplash("Starting...");

  prefs.begin("iss", true); panPhys = clampd(prefs.getFloat("pPan", 90), 0, 180); tiltPhys = clampd(prefs.getFloat("pTilt", 90), 0, 180); prefs.end();
  wantPan = panPhys; wantTilt = tiltPhys; setGoal(wantPan, wantTilt, 0, 0, millis());   // stay put until there is something to aim at
  rstWhy = esp_reset_reason();
  prefs.begin("iss", false); if (prefs.getInt("lastVer", 0) != FW_VER) { prefs.putInt("lastVer", FW_VER); if (rstWhy == ESP_RST_SW) { char v[16]; snprintf(v, sizeof v, "Version %d", FW_VER); oledMsg("UPDATED", v); delay(1800); } } prefs.end();
  if (rstWhy == ESP_RST_BROWNOUT) { prefs.begin("iss", false); powerDips = prefs.getInt("dips", 0) + 1; prefs.putInt("dips", (int)powerDips); prefs.end(); oledMsg("POWER DIPPED", "Restarted itself.", "Try a short, thick", "cord or 2A charger"); delay(3000); }
  else { prefs.begin("iss", true); powerDips = prefs.getInt("dips", 0); prefs.end(); }

  WiFiManager wm;
  bool forget = false;
  // Forget Wi-Fi only if the button is already down at power-up AND stays held for 3 s. A quick tap during boot does nothing.
  if (digitalRead(PIN_BTN) == LOW || digitalRead(PIN_BOOT) == LOW) {
    oledMsg("Keep holding", "to forget Wi-Fi", "(release to cancel)");
    uint32_t t0 = millis();
    forget = true;
    while (millis() - t0 < 3000) {
      if (digitalRead(PIN_BTN) != LOW && digitalRead(PIN_BOOT) != LOW) { forget = false; break; }
      delay(20);
    }
    if (!forget) oledSplash("Starting...");
  }
  if (forget) { wm.resetSettings(); oledMsg("Wi-Fi forgotten", "Starting setup..."); delay(1500); }
  wm.setAPCallback([](WiFiManager*) {
    oledMsg("WI-FI SETUP", "On your phone join:", "ISS-Pointer-Setup", "then pick home Wi-Fi");
  });
  wm.setConfigPortalTimeout(300);
  // Join on its own wherever it is: first its own saved Wi-Fi, then the second Wi-Fi typed in from the app
  // (hidden networks work: they are joined by name). The setup hotspot is only the last resort.
  bool joined = false;
  wifi2Load();
  if (!forget) {
    auto tryJoin = [](const char* ssid, const char* pass, uint32_t ms) -> bool {
      if (ssid) WiFi.begin(ssid, pass); else WiFi.begin();
      uint32_t t0 = millis();
      while (WiFi.status() != WL_CONNECTED && millis() - t0 < ms) { oledSplash(ssid ? "Trying 2nd Wi-Fi" : "Joining Wi-Fi"); delay(90); }
      if (WiFi.status() == WL_CONNECTED) return true;
      WiFi.disconnect(false, false); delay(200); return false;
    };
    WiFi.mode(WIFI_STA);
    WiFi.persistent(false);                       // trying the built-in network never erases the saved one
    for (int round = 0; round < 2 && !joined; round++) {
      joined = tryJoin(nullptr, nullptr, 15000);
      if (!joined && w2s[0]) joined = tryJoin(w2s, w2p, 20000);
    }
    WiFi.persistent(true);
  }
  if (!joined && !wm.autoConnect("ISS-Pointer-Setup")) safeRestart(0);
  wifiUp = true;
  strlcpy(ipText, WiFi.localIP().toString().c_str(), sizeof ipText);
  // Motors start only now, after Wi-Fi has finished connecting (its biggest power draw). They wake one at a time.
  motionStart();

  configTime(0, 0, "pool.ntp.org", "time.google.com", "time.cloudflare.com");
  MDNS.begin("pointer");
  setupWeb();
  relayStart();                                    // connect to the relay in the background
  if (S.useCompass && CAL.haveNorth) startNorthCheck(false);   // power-up: parked compass check, once
  Serial.printf("Ready: http://pointer.local  or  http://%s\n", ipText);
  // Safety net: if the main loop ever gets stuck for 30 seconds, the pointer restarts by itself
  // (and comes back aimed where it was) instead of needing someone to unplug it.
  esp_task_wdt_config_t wc = { .timeout_ms = 30000, .idle_core_mask = (1 << 0), .trigger_panic = true };
  if (esp_task_wdt_reconfigure(&wc) != ESP_OK) esp_task_wdt_init(&wc);
  enableLoopWDT();
}

void loop() {
  server.handleClient();
  {                                                      // keep the address on the screen and QR current if the router hands out a new one
    static uint32_t lastIp = 0;
    if (millis() - lastIp > 5000) { lastIp = millis(); 
      static uint32_t downSince = 0, lastTry = 0;
      if (WiFi.status() == WL_CONNECTED) { downSince = 0; wifiUp = true; String ip = WiFi.localIP().toString(); if (strcmp(ip.c_str(), ipText)) strlcpy(ipText, ip.c_str(), sizeof ipText); }
      else {                                              // Wi-Fi dropped: say so on the screen and keep trying
        if (!downSince) downSince = millis();
        if (millis() - downSince > 10000) wifiUp = false;
        if (millis() - lastTry > 30000) { lastTry = millis(); WiFi.reconnect(); }
      }
    }
  }
  buttonTick();
  calTick();
  northCheckTick();
  {                                                      // a new version that has run this long with Wi-Fi has passed its trial
    static bool passed = false;
    if (!passed && millis() > 25000 && WiFi.status() == WL_CONNECTED) { passed = true; esp_ota_mark_app_valid_cancel_rollback(); }
  }

  // orbit data: fetch when missing, then refresh twice a day
  if (wifiUp && timeOk()) {
    uint32_t age = millis() - tleFetchedAt;
    if (!tleEverTried || (ISS.ok ? age > 43200000UL : age > 600000UL)) {
      tleEverTried = true; tleFetchedAt = millis();
      fetchTle();
    }
  }
  tleCollect();
  if (timeOk()) passSearchTick(nowMs());
  thinkTick();
  motionGoalTick();
  posSaveTick();
  ringTick();
  oledTick();
}
