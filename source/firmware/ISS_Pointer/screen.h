// screen.h  -  everything drawn on the little 128 x 64 screen.
// v25: laid out for the real window, bottom up. The screen sits back in the wood like a tunnel: from straight ahead the
// top 6 rows are hidden, and looking down at it hides about 20. So what matters most is big and at the bottom (rows 26-62),
// the top rows only get small extras, and nothing at all is drawn above row TOP.
// Left half: a live sky dial, turned the way you see the sky when you stand in front of the screen
// (top of the dial = the way you are facing). Right half: what it is pointing at, and when the
// space station comes next. Included from ISS_Pointer.ino after all the globals it uses.
#pragma once
#include <Fonts/FreeSansBold9pt7b.h>
#include <Fonts/FreeSansBold12pt7b.h>
#include <Fonts/FreeSans9pt7b.h>
#include "logo.h"

#define C_ON  SSD1306_WHITE
#define C_OFF SSD1306_BLACK
#define F_NAME (&FreeSansBold9pt7b)
#define F_THIN (&FreeSans9pt7b)
#define F_BIG  (&FreeSansBold12pt7b)
#define F_TEXT ((const GFXfont*)nullptr)       // the built-in 5x7 font

#define TOP 7                                   // first row you can see through the wood opening, looking straight at it
#define ROW_TOP  10                             // top of the small extra line
#define ROW_NAME 39                             // baseline of the name (rows 27-39)
#define ROW_BIG  62                             // baseline of the big line at the bottom (rows 46-62)
uint32_t scrFrame = 0;                          // counts fifths of a second; drives everything that blinks

// ------------------------------------------------------------------ text helpers
// The small font is drawn heavy (every letter twice, a pixel apart). Letters sit 7 px apart so they stay clear of each other;
// a line too long for its space squeezes to 6 and is drawn thin, which reads better than heavy letters that touch.
int smallRoom = 73;                             // how wide a line may be: the right-hand panel, or the whole screen on message cards
int smallAdv(const char* s) { return ((int)strlen(s) * 7 + 1 <= smallRoom) ? 7 : 6; }
int textW(const GFXfont* f, const char* s) {
  if (!f) return (int)strlen(s) * smallAdv(s) + 1;
  int w = 0;
  for (; *s; s++) {
    uint8_t c = (uint8_t)*s;
    if (c < f->first || c > f->last) continue;
    w += f->glyph[c - f->first].xAdvance;
  }
  return w;
}
// Big fonts: y is the baseline.  F_TEXT (5x7): y is the top of the letters.
void txt(int x, int y, const char* s, const GFXfont* f = F_TEXT, uint16_t col = C_ON) {
  oled.setFont(f); oled.setTextSize(1); oled.setTextWrap(false); oled.setTextColor(col);
  if (!f) { int adv = smallAdv(s); for (int i = 0; s[i]; i++) { oled.drawChar(x + i * adv, y, s[i], col, col, 1); if (adv == 7 && !strchr("mwMW", s[i])) oled.drawChar(x + i * adv + 1, y, s[i], col, col, 1); } return; }   // m and w have three strokes: doubled they smudge, so they stay single
  oled.setCursor(x, y); oled.print(s);
}
int txtC(int cx, int y, const char* s, const GFXfont* f = F_TEXT, uint16_t col = C_ON) {
  int w = textW(f, s); txt(cx - w / 2, y, s, f, col); return w;
}
int txtR(int rx, int y, const char* s, const GFXfont* f = F_TEXT, uint16_t col = C_ON) {
  int w = textW(f, s); txt(rx - w + 1, y, s, f, col); return w;
}
void degAt(int x, int y, uint16_t col = C_ON) { oled.drawCircle(x + 2, y + 2, 2, col); }    // a degree ring
// "42° up" in the 5x7 font; returns where it ended
int txtUp(int x, int y, int v) {
  char b[12]; snprintf(b, sizeof b, "%d", v);
  txt(x, y, b); x += textW(F_TEXT, b) - 1;
  degAt(x, y - 1); txt(x + 8, y, "up");
  return x + 8 + 15;
}
// big digits, small units: 2h 14m / 23 min / 4:29.  yb = baseline of the digits. Returns the end. (draw = false: only measure)
int txtDur(int x, int yb, double secs, const GFXfont* f = F_NAME, bool draw = true) {
  char b[8]; int s = secs < 0 ? 0 : (int)(secs + 0.5);
  auto put = [&](const char* t, bool big) { if (big) { if (draw) txt(x, yb, t, f); x += textW(f, t); } else { if (draw) txt(x, yb - 6, t); } };
  if (s >= 3600) {
    snprintf(b, sizeof b, "%d", s / 3600); put(b, true); put("h", false); x += 9;
    snprintf(b, sizeof b, "%d", (s % 3600) / 60); put(b, true); put("m", false); return x + 6;
  }
  if (s >= 600) { snprintf(b, sizeof b, "%d", s / 60); put(b, true); x += 2; put("min", false); return x + 20; }
  snprintf(b, sizeof b, "%d:%02d", s / 60, s % 60); put(b, true);
  return x;
}
// Names: bold if it fits, then regular, then the small font, then two small lines. Returns the width used.
int drawName(const char* nm, int x, int w) {
  if (textW(F_NAME, nm) <= w) { txt(x, ROW_NAME, nm, F_NAME); return textW(F_NAME, nm); }
  if (textW(F_THIN, nm) <= w) { txt(x, ROW_NAME, nm, F_THIN); return textW(F_THIN, nm); }
  int max = w / 6;
  if ((int)strlen(nm) <= max) { txt(x, ROW_NAME - 9, nm); return textW(F_TEXT, nm); }
  char a[24], b[24];
  strlcpy(a, nm, sizeof a);
  int cut = -1;
  for (int i = 0; a[i] && i <= max; i++) if (a[i] == ' ') cut = i;
  if (cut > 0) { a[cut] = 0; strlcpy(b, nm + cut + 1, sizeof b); }
  else { a[max] = 0; strlcpy(b, nm + max, sizeof b); }
  if ((int)strlen(b) > max) { b[max - 1] = '.'; b[max] = 0; }
  txt(x, ROW_NAME - 13, a); txt(x, ROW_NAME - 4, b);
  return w;
}
// status tag. filled = solid white with black letters
void pill(int x, int y, int w, const char* s, bool filled) {
  if (filled) { oled.fillRoundRect(x, y, w, 12, 3, C_ON); txtC(x + w / 2, y + 3, s, F_TEXT, C_OFF); }
  else { oled.drawRoundRect(x, y, w, 12, 3, C_ON); oled.drawRoundRect(x + 1, y + 1, w - 2, 10, 2, C_ON); txtC(x + w / 2, y + 3, s, F_TEXT, C_ON); }
}

// ------------------------------------------------------------------ little pictures
void icoIss(int cx, int cy, uint16_t c = C_ON) {           // 17 x 9: four fat solar wings on a truss, modules in the middle
  static const int8_t WX[4] = { -8, -4, 2, 6 };
  for (int i = 0; i < 4; i++) { oled.fillRect(cx + WX[i], cy - 4, 3, 3, c); oled.fillRect(cx + WX[i], cy + 2, 3, 3, c); }
  oled.fillRect(cx - 8, cy - 1, 17, 2, c); oled.fillRect(cx - 2, cy - 2, 5, 5, c);
}
const uint8_t HEART_S[] PROGMEM = { 0x6C, 0xFE, 0xFE, 0x7C, 0x38, 0x10 };                                         // 7 x 6
const uint8_t HEART_L[] PROGMEM = { 0x63, 0x00, 0xF7, 0x80, 0xFF, 0x80, 0xFF, 0x80, 0x7F, 0x00, 0x3E, 0x00, 0x1C, 0x00, 0x08, 0x00 }; // 9 x 8
void heart(int x, int y) {                                   // a heartbeat: big, small, big, rest
  int f = scrFrame % 8;
  if (f == 0 || f == 2) oled.drawBitmap(x, y, HEART_L, 9, 8, C_ON);
  else oled.drawBitmap(x + 1, y + 1, HEART_S, 7, 6, C_ON);
}
void arrowAt(int cx, int cy, double angDeg, int rTip, int rTail, int head) {
  double a = angDeg * D2R, s = sin(a), c = cos(a);
  int tx = cx + (int)lround(rTip * s), ty = cy - (int)lround(rTip * c);
  int bx = cx - (int)lround(rTail * s), by = cy + (int)lround(rTail * c);
  int hx = cx + (int)lround((rTip - head) * s), hy = cy - (int)lround((rTip - head) * c);
  double hw = head * 0.6;
  if (rTail > -(rTip - head)) { oled.drawLine(bx, by, hx, hy, C_ON); oled.drawLine(bx + 1, by, hx + 1, hy, C_ON); oled.drawLine(bx, by + 1, hx, hy + 1, C_ON); }
  oled.fillTriangle(tx, ty, hx + (int)lround(c * hw), hy + (int)lround(s * hw), hx - (int)lround(c * hw), hy - (int)lround(s * hw), C_ON);
}
void brackets(int x, int y, int d) {                         // lock-on corners
  for (int sx = -1; sx <= 1; sx += 2) for (int sy = -1; sy <= 1; sy += 2) {
    int cx = x + sx * d, cy = y + sy * d;
    oled.fillRect(sx < 0 ? cx : cx - 4, sy < 0 ? cy : cy - 1, 5, 2, C_ON);    // two pixels thick
    oled.fillRect(sx < 0 ? cx : cx - 1, sy < 0 ? cy : cy - 4, 2, 5, C_ON);
  }
}

// ------------------------------------------------------------------ the sky dial
#define DIAL_X 25
#define DIAL_Y 37
#define DIAL_R 25
#define PNL_X 54                                               // the words start here
#define PNL_W 73
void dialXY(double azDev, double alt, int* x, int* y) {
  double r = (90.0 - clampd(alt, 0, 90)) / 90.0 * DIAL_R, a = azDev * D2R;
  *x = DIAL_X + (int)lround(r * sin(a)); *y = DIAL_Y - (int)lround(r * cos(a));
}
void drawDial(bool rings) {
  oled.drawCircle(DIAL_X, DIAL_Y, DIAL_R, C_ON); oled.drawCircle(DIAL_X, DIAL_Y, DIAL_R - 1, C_ON);   // a two-pixel ring
  double h = corrUse();                                     // the compass direction the top of the dial faces
  for (int k = 0; k < 8; k++) {
    double a = (k * 45 - h) * D2R, s = sin(a), c = cos(a);
    int r0 = (k & 1) ? DIAL_R - 4 : DIAL_R - 7;
    int x0 = DIAL_X + (int)lround(r0 * s), y0 = DIAL_Y - (int)lround(r0 * c), x1 = DIAL_X + (int)lround(DIAL_R * s), y1 = DIAL_Y - (int)lround(DIAL_R * c);
    oled.drawLine(x0, y0, x1, y1, C_ON); oled.drawLine(x0 + 1, y0, x1 + 1, y1, C_ON); oled.drawLine(x0, y0 + 1, x1, y1 + 1, C_ON);
  }
  double a = -h * D2R;
  int nx = DIAL_X + (int)lround((DIAL_R - 11) * sin(a)), ny = DIAL_Y - (int)lround((DIAL_R - 11) * cos(a));
  oled.fillRect(nx - 5, ny - 6, 11, 13, C_OFF);
  txt(nx - 3, ny - 3, "N");
  if (rings) { oled.fillRect(DIAL_X - 2, DIAL_Y, 5, 1, C_ON); oled.fillRect(DIAL_X, DIAL_Y - 2, 1, 5, C_ON); }
}
// the thing being pointed at, drawn as a tiny picture of itself
void drawBlip(int x, int y, Kind k, int body) {
  oled.fillCircle(x, y, 7, C_OFF);                          // clear a little space around it
  if (k == K_ISS) { oled.fillRect(x - 10, y - 6, 21, 13, C_OFF); icoIss(x, y); return; }
  if (k == K_BODY) {
    switch (body) {
      case B_MOON: {
        double ill; bool wax; moonPhase(nowMs(), &ill, &wax);
        oled.fillCircle(x, y, 6, C_ON);
        int sh = (int)lround(12 * ill);
        if (sh < 12) oled.fillCircle(wax ? x - sh : x + sh, y, 6, C_OFF);
        oled.drawCircle(x, y, 6, C_ON); oled.drawCircle(x, y, 5, C_ON);
        return;
      }
      case B_MERCURY: oled.fillCircle(x, y, 3, C_ON); return;
      case B_VENUS: oled.fillCircle(x, y, 5, C_ON); return;
      case B_MARS: oled.fillCircle(x, y, 4, C_ON); oled.fillRect(x - 2, y - 2, 2, 2, C_OFF); return;
      case B_JUPITER:
        oled.fillCircle(x, y, 6, C_ON);
        oled.fillRect(x - 6, y - 2, 13, 2, C_OFF); oled.fillRect(x - 5, y + 2, 11, 2, C_OFF);
        return;
      case B_SATURN:
        oled.fillCircle(x, y, 4, C_ON);
        for (int i = 0; i < 3; i++) oled.drawLine(x - 9, y + 4 + i - 3, x + 9, y - 4 + i - 3, i == 1 ? C_ON : C_OFF);
        oled.drawLine(x - 9, y + 3, x + 9, y - 3, C_ON); oled.drawLine(x - 9, y + 4, x + 9, y - 2, C_ON);
        return;
      default: oled.fillCircle(x, y, 3, C_ON); return;
    }
  }
  if (k == K_SAT) {                                         // a satellite: a body and two solar panels
    oled.fillRect(x - 8, y - 4, 17, 9, C_OFF); oled.fillRect(x - 2, y - 2, 5, 5, C_ON); oled.fillRect(x - 8, y - 3, 5, 7, C_ON); oled.fillRect(x + 4, y - 3, 5, 7, C_ON);
    oled.fillRect(x - 6, y - 3, 1, 7, C_OFF); oled.fillRect(x + 6, y - 3, 1, 7, C_OFF); return;
  }
  if (k == K_FREE) {                                        // hand aim: a crosshair
    oled.drawCircle(x, y, 4, C_ON); oled.drawCircle(x, y, 3, C_ON); oled.fillRect(x - 1, y - 1, 3, 3, C_ON);
    oled.fillRect(x - 8, y, 4, 2, C_ON); oled.fillRect(x + 5, y, 4, 2, C_ON);
    oled.fillRect(x, y - 8, 2, 4, C_ON); oled.fillRect(x, y + 5, 2, 4, C_ON);
    return;
  }
  // a star or deep-sky object: a fat four-point twinkle
  oled.fillRect(x - 5, y - 1, 11, 3, C_ON); oled.fillRect(x - 1, y - 5, 3, 11, C_ON); oled.fillCircle(x, y, 2, C_ON);
}

// The space station's path across the dial (this pass, or the next one when it is about to come)
struct Track { double key = -1; int n = 0; float az[48], alt[48]; } trk;
void buildTrack(double t0, double t1, double key) {
  if (trk.key == key) return;
  trk.key = key; trk.n = 0;
  for (double t = t0; t <= t1 && trk.n < 48; t += 15000) {
    IssState s = issState(ISS, t, S.lat, S.lon);
    if (s.el > 0) { trk.az[trk.n] = s.az; trk.alt[trk.n] = s.el; trk.n++; }
    else if (trk.n) break;
  }
}
void drawTrack(bool startMark) {
  int px = 0, py = 0;
  for (int i = 0; i < trk.n; i++) {
    int x, y; dialXY(nrm(trk.az[i] - corrUse()), trk.alt[i], &x, &y);
    oled.fillRect(x, y, 2, 2, C_ON);
    if (i == 0 && startMark) { oled.drawCircle(x, y, 3, C_ON); oled.drawCircle(x, y, 4, C_ON); }
    if (i == trk.n - 1 && i > 0) arrowAt(x, y, atan2((double)(x - px), (double)(py - y)) * R2D, 0, 0, 7);   // where it leaves
    px = x; py = y;
  }
}
// When does the next visible pass really come into view (above the horizon and lit by the Sun)?
// nextVisibleStart is when it is 10 degrees up; this is the moment the screen and arm switch to it.
double passAppears() {
  static double key = -1, at = 0;
  if (key == nextVisibleStart) return at;
  key = nextVisibleStart; at = nextVisibleStart;
  if (!ISS.ok || nextVisibleStart <= 0) return at;
  for (double t = nextVisibleStart - 600000; t < nextVisibleStart + 600000; t += 5000) {
    IssState s = issState(ISS, t, S.lat, S.lon);
    if (s.el > 0 && issSunlit(t, s)) {                      // found it: now to the second
      at = t;
      for (int k = 0; k < 5; k++) { IssState q = issState(ISS, at - 1000, S.lat, S.lon); if (q.el > 0 && issSunlit(at - 1000, q)) at -= 1000; else break; }
      break;
    }
  }
  return at;
}
// When does it fade out (sets, or slides into the Earth's shadow)?
double passEnds(double ms) {
  static double key = -1, endT = 0;
  if (fabs(ms - key) < 15000) return endT;
  key = ms; endT = ms;
  for (double t = ms; t < ms + 900000; t += 5000) {
    IssState s = issState(ISS, t, S.lat, S.lon);
    if (s.el <= 0 || !issSunlit(t, s)) break;
    endT = t;
  }
  return endT;
}

const char* passFrom() {                                      // which way to look when it appears
  static double key = -1; static char d[4] = "";
  if (key != nextVisibleStart) { key = nextVisibleStart; IssState s = issState(ISS, passAppears(), S.lat, S.lon); strlcpy(d, dir8(s.az), sizeof d); }
  return d;
}

// ------------------------------------------------------------------ whole screens
void showFrame() {
  // Screen saver for the OLED: the picture moves by one pixel every few minutes so nothing burns in.
  uint8_t* b = oled.getBuffer();
  if ((millis() / 240000) % 2) for (int p = 0; p < 8; p++) { memmove(b + p * 128 + 1, b + p * 128, 127); b[p * 128] = 0; }
  if ((millis() / 480000) % 2) for (int x = 0; x < 128; x++) {
    for (int p = 7; p > 0; p--) b[p * 128 + x] = (uint8_t)((b[p * 128 + x] << 1) | (b[(p - 1) * 128 + x] >> 7));
    b[x] = (uint8_t)(b[x] << 1);
  }
  oledSend();
}
void titleBar(const char* t) { oled.fillRoundRect(0, TOP, 128, 14, 3, C_ON); smallRoom = 120; txtC(64, TOP + 4, t, F_TEXT, C_OFF); smallRoom = 73; }
// A message card: a white title bar, then one big line, or up to three small ones
void oledMsg(const char* a, const char* b = "", const char* c = "", const char* d = "") {
  if (!haveOled) return;
  oled.clearDisplay();
  titleBar(a);
  if (!*c && !*d && textW(F_NAME, b) <= 126) txtC(64, 47, b, F_NAME);
  else if (!*d && textW(F_NAME, b) <= 126 && textW(F_NAME, c) <= 126) { txtC(64, 38, b, F_NAME); txtC(64, 57, c, F_NAME); }
  else { smallRoom = 127; txtC(64, 27, b); txtC(64, 40, c); txtC(64, 53, d); smallRoom = 73; }
  oledSend();
}
// The start-up picture: the title and what it's doing, the edge of the Earth below, and the space station flying over
void drawSplash(const char* status) {
  oled.clearDisplay();
  uint32_t r = 0x2545F491;
  for (int i = 0; i < 34; i++) {
    r = r * 1664525u + 1013904223u;
    int x = (r >> 8) % 128, y = TOP + (r >> 20) % 50;
    if ((i * 7 + scrFrame) % 13) oled.drawPixel(x, y, C_ON);  // a few stars twinkle
  }
  double t = (millis() % 9000) / 9000.0 * 2 - 1;
  int ix = 64 + (int)lround(74 * t), iy = 14 + (int)lround(8 * t * t);
  oled.fillRect(ix - 9, iy - 5, 19, 11, C_OFF); icoIss(ix, iy);
  oled.fillCircle(64, 338, 280, C_ON);                        // the Earth
  oled.fillRect(2, 25, 124, 29, C_OFF);
  const char* ttl = "ISS POINTER";                          // the title, letters set a touch tighter
  int tw = 0; for (const char* c = ttl; *c; c++) { char one[2] = { *c, 0 }; tw += textW(F_NAME, one) - (*c == ' ' ? 0 : 1); }
  int tx = 64 - tw / 2;
  for (const char* c = ttl; *c; c++) { char one[2] = { *c, 0 }; txt(tx, 39, one, F_NAME); tx += textW(F_NAME, one) - (*c == ' ' ? 0 : 1); }
  smallRoom = 124; txtC(64, 46, status); smallRoom = 73;
}
// The Gwaltney logo, full screen, bold white on black. Shown first thing at power-up.
void oledLogo(uint32_t ms) {
  if (!haveOled) return;
  oled.clearDisplay(); oled.drawBitmap(0, 4, LOGO_BMP, 128, 64, C_ON); oledSend();
  delay(ms);
}
void oledSplash(const char* status) { if (!haveOled) return; scrFrame = millis() / 200; drawSplash(status); oledSend(); }

extern char rlCode[17]; extern volatile int otaState, otaPct;
void drawQr() {                                             // a QR code that opens the online app, linked to this pointer
  static char url[56] = ""; static uint8_t mods[128]; static QRCode qr; static bool made = false;
  char want[56]; snprintf(want, sizeof want, "HTTPS://JUGE88.GITHUB.IO/SKY/K/%s", rlCode);   // capitals keep the code small
  if (!made || strcmp(want, url)) { strlcpy(url, want, sizeof url); qrcode_initText(&qr, mods, 2, ECC_LOW, url); made = true; }
  oled.clearDisplay();
  int sc = 2, side = qr.size * sc + 8, y0 = 64 - side;      // 25 modules x 2 px + a white border, as low as it goes
  oled.fillRect(0, y0, side, side, C_ON);
  for (int y = 0; y < qr.size; y++) for (int x = 0; x < qr.size; x++)
    if (qrcode_getModule(&qr, x, y)) oled.fillRect(4 + x * sc, y0 + 4 + y * sc, sc, sc, C_OFF);
  int X = side + 5;
  txt(X, TOP + 12, "SCAN", F_NAME);
  txt(X, 24, "the app");
  txt(X, 37, "or type:");
  char a[12] = "", c[12] = "";                              // split the address so it fits: "192.168." / "1.23"
  const char* d = strchr(ipText, '.'); if (d) d = strchr(d + 1, '.');
  if (d) { size_t n = d - ipText + 1; if (n > 11) n = 11; memcpy(a, ipText, n); a[n] = 0; strlcpy(c, d + 1, sizeof c); }
  else strlcpy(a, ipText, sizeof a);
  txt(X, 46, a); txt(X, 55, c);
  oledSend();                                               // (never shifted by the screen saver: a phone has to read it)
}
void drawUpdate() {                                         // new software coming in: a bar that fills up
  oled.clearDisplay();
  bool done = otaState == 3; int p = done ? 100 : otaPct;
  smallRoom = 127; txtC(64, ROW_TOP, "Don't unplug me"); smallRoom = 73;
  char b[16]; snprintf(b, sizeof b, "Updating %d%%", p); txtC(64, 40, done ? "Restarting" : b, F_NAME);
  oled.drawRoundRect(2, 49, 124, 13, 4, C_ON); if (p > 3) oled.fillRoundRect(5, 52, 118 * p / 100, 7, 2, C_ON);
  oledSend();
}
void drawCalibrate(int pct) {                               // turn the pointer one full circle; the ring fills as it really turns
  oled.clearDisplay();
  oled.drawCircle(DIAL_X, DIAL_Y, DIAL_R, C_ON); oled.drawCircle(DIAL_X, DIAL_Y, DIAL_R - 6, C_ON);
  for (double d = 0; d < 3.6 * pct; d += 1.5) {
    double s = sin(d * D2R), c = cos(d * D2R);
    for (int rr = DIAL_R - 5; rr <= DIAL_R - 1; rr++) oled.drawPixel(DIAL_X + (int)lround(rr * s), DIAL_Y - (int)lround(rr * c), C_ON);
  }
  double a = fmod(millis() * 0.09, 360);                     // an arrowhead running round, clockwise
  int ax = DIAL_X + (int)lround(14 * sin(a * D2R)), ay = DIAL_Y - (int)lround(14 * cos(a * D2R));
  arrowAt(ax, ay, a + 90, 3, 0, 5);
  char b[6]; snprintf(b, sizeof b, "%d", pct);
  if (pct < 100) { int w = textW(F_NAME, b); oled.fillRect(DIAL_X - w / 2 - 1, DIAL_Y - 7, w + 2, 15, C_OFF); txtC(DIAL_X, DIAL_Y + 6, b, F_NAME); }
  txt(PNL_X, 28, "TURN ME"); txt(PNL_X, 41, "clockwise"); txt(PNL_X, 54, "full turn");
  showFrame();
}
void drawNorthCheck() {                                     // the arm is parked while the compass is read
  oled.clearDisplay();
  oled.drawCircle(DIAL_X, DIAL_Y, DIAL_R, C_ON); oled.drawCircle(DIAL_X, DIAL_Y, DIAL_R - 1, C_ON);
  double ph = fmod(millis() / 1000.0, 6.0), wob = 28 * sin(ph * 4.5) * exp(-ph / 1.9);     // the needle swings, then settles
  arrowAt(DIAL_X, DIAL_Y, wob, 19, 0, 7);
  double a = (wob + 180) * D2R;
  oled.drawLine(DIAL_X, DIAL_Y, DIAL_X + (int)lround(15 * sin(a)), DIAL_Y - (int)lround(15 * cos(a)), C_ON);
  oled.fillCircle(DIAL_X, DIAL_Y, 2, C_ON);
  txt(PNL_X, ROW_TOP, "Checking");
  txt(PNL_X, ROW_NAME, "NORTH", F_NAME);
  txt(PNL_X, 54, "Hold still");
  showFrame();
}
void drawTurned(double d) {                                 // the compass says the case was turned: ask before changing the aim
  oled.clearDisplay();
  smallRoom = 127; txtC(64, ROW_TOP, d > 0 ? "Compass: to the right" : "Compass: to the left"); 
  char b[16]; snprintf(b, sizeof b, "Turned %d", (int)lround(fabs(d)));
  int w = textW(F_NAME, b), x = 64 - (w + 9 + textW(F_NAME, "?")) / 2;
  txt(x, 40, b, F_NAME); oled.drawCircle(x + w + 3, 30, 2, C_ON); oled.drawCircle(x + w + 3, 30, 1, C_ON); txt(x + w + 9, 40, "?", F_NAME);
  if (scrFrame % 8 < 6) txtC(64, 53, "Press button: fix");
  smallRoom = 73;
  showFrame();
}

// ------------------------------------------------------------------ the right-hand panel
// Rows: a small extra line on top (often hidden), the name in the middle, and the big line at the bottom.
// The big line is MOVING while the arm swings, LOCKED for a moment when it arrives, and then where to look.
bool panelTag(bool locked, bool up, int X = PNL_X) {
  static uint32_t since = 0; static bool was = true; const int y = 49, w = 127 - X;
  if (!wifiUp && (millis() / 3000) % 2) { pill(X, y, w, "NO WI-FI", true); return true; }
  if (!locked) { was = false; static const char* m[3] = { "MOVING", "MOVING.", "MOVING.." }; pill(X, y, w, m[scrFrame % 3], false); return true; }
  if (!was) { was = true; since = millis(); }
  if (up && since && millis() - since < 2500) { pill(X, y, w, "LOCKED", true); return true; }
  return false;
}
// "42° SW", as big as it fits
void panelAim(double alt, double az) {
  if (alt < 0) { txt(PNL_X, ROW_BIG, "Not up", F_NAME); return; }
  char b[8]; snprintf(b, sizeof b, "%d", (int)lround(alt));
  const GFXfont* f = textW(F_BIG, b) + 6 + textW(F_BIG, dir8(az)) <= PNL_W ? F_BIG : F_NAME; int h = f == F_BIG ? 14 : 10;
  txt(PNL_X, ROW_BIG, b, f); int x = PNL_X + textW(f, b);
  oled.drawCircle(x + 2, ROW_BIG - h, 2, C_ON); oled.drawCircle(x + 2, ROW_BIG - h, 1, C_ON);   // the degree ring
  txtR(PNL_X + PNL_W - 1, ROW_BIG, dir8(az), f);
}
// the small line on top: when to look for the space station next
void panelNextPass() {
  double ms = nowMs(); char w[16];
  if (!S.locSet) strcpy(w, "Set place");
  else if (!ISS.ok || nextVisibleStart <= ms) return;
  else { int m = (int)(fmax(0, passAppears() - ms) / 60000.0 + 0.5); if (m >= 60) snprintf(w, sizeof w, "ISS %dh %dm", m / 60, m % 60); else snprintf(w, sizeof w, "ISS %d min", m); }
  txt(PNL_X, ROW_TOP, w);
}
// following the space station while it is on the other side of the world: the countdown is the whole story
void panelStation() {
  double ms = nowMs();
  if (!S.locSet) { txt(PNL_X, 30, "Set your"); txt(PNL_X, 42, "place in"); txt(PNL_X, 54, "the app"); return; }
  if (!ISS.ok) { txt(PNL_X, ROW_NAME, "ISS", F_NAME); txt(PNL_X, 54, "Loading"); return; }
  if (nextVisibleStart <= ms) { txt(PNL_X, ROW_NAME, "ISS", F_NAME); txt(PNL_X, 45, "None to"); txt(PNL_X, 55, "see today"); return; }
  double s = fmax(0, passAppears() - ms) / 1000.0;
  char w[16]; snprintf(w, sizeof w, "from %s", passFrom()); txt(PNL_X, ROW_TOP, w);
  txt(PNL_X, ROW_NAME, "Next", F_THIN); txt(PNL_X + textW(F_THIN, "Next") + 5, ROW_NAME, "ISS", F_NAME);
  txtDur(PNL_X, ROW_BIG, s, txtDur(0, 0, s, F_BIG, false) <= PNL_W ? F_BIG : F_NAME);
}

void drawMain(double ms) {
  oled.clearDisplay();
  bool alert = S.alert && !takeover && TG.kind != K_FREE && ISS.ok && nextVisibleStart > ms && (nextVisibleStart - ms) / 60000.0 <= S.lead;
  Kind k = takeover ? K_ISS : TG.kind;
  bool locked = !slewing();
  double armAz, armAlt; anglesFor(panPhys, tiltPhys, &armAz, &armAlt);

  // ----- left: the sky dial
  drawDial(true);
  if (takeover) buildTrack(ms - 360000, ms + 600000, floor(ms / 30000));
  else if (alert) buildTrack(passAppears() - 60000, passAppears() + 900000, nextVisibleStart);
  if (takeover || alert) drawTrack(alert);
  if (tgtOk) {
    int bx, by; dialXY(nrm(tgtAz - corrUse()), tgtAlt, &bx, &by);
    if (!locked) {                                           // where the arm is now, and a dotted line out to it
      int ax, ay; dialXY(armAz, armAlt, &ax, &ay);
      for (int i = 3; i < 40; i += 5) oled.fillRect(DIAL_X + (ax - DIAL_X) * i / 40, DIAL_Y + (ay - DIAL_Y) * i / 40, 2, 2, C_ON);
      oled.fillRect(ax - 5, ay - 5, 11, 11, C_OFF); oled.drawRect(ax - 4, ay - 4, 9, 9, C_ON); oled.drawRect(ax - 3, ay - 3, 7, 7, C_ON);
    }
    bool wide = k == K_ISS || k == K_SAT || (k == K_BODY && TG.body == B_SATURN);
    if (tgtAlt >= 0) {
      if (takeover) { int st = (millis() / 100) % 10; if (st < 8) { int rr = 11 + st; oled.drawCircle(bx, by, rr, C_ON); oled.drawCircle(bx, by, rr + 1, C_ON); } }   // radar ping
      drawBlip(bx, by, k, TG.body);
      if (!takeover && locked) brackets(bx, by, (wide ? 12 : 10) + ((scrFrame % 6 < 3) ? 0 : 1));                      // lock-on corners
    } else {                                                 // below the horizon: waiting on the rim
      bool lit = scrFrame % 4 < 3;
      if (k == K_ISS && !alert) {                            // scanning for the space station: a slow radar sweep
        double sw = fmod(millis() * 0.03, 360);
        for (int j = 0; j < 3; j++) {
          double a = (sw - j * 5) * D2R, sa = sin(a), ca = cos(a);
          for (int rr = 3; rr < DIAL_R - 2; rr += (j ? 2 + j : 1)) { int px = DIAL_X + (int)lround(rr * sa), py = DIAL_Y - (int)lround(rr * ca); oled.fillRect(px, py, j ? 1 : 2, j ? 1 : 2, C_ON); }
        }
        double d = fabs(nrm180(nrm(tgtAz - corrUse()) - sw));
        lit = d < 40 || scrFrame % 4 < 2;                    // the blip lights up as the sweep passes it
        if (d < 40) { oled.fillCircle(bx, by, 5, C_OFF); oled.fillCircle(bx, by, 4, C_ON); lit = false; }
      }
      if (lit) { oled.fillCircle(bx, by, 5, C_OFF); oled.drawCircle(bx, by, 4, C_ON); oled.drawCircle(bx, by, 3, C_ON); }
    }
  }

  // ----- right: words
  oled.fillRect(PNL_X - 3, 0, 128 - PNL_X + 3, 64, C_OFF);
  bool blink = scrFrame % 4 < 2; char w[16];
  if (takeover) {
    int s = (int)fmax(0, (passEnds(ms) - ms) / 1000.0 + 0.5); snprintf(w, sizeof w, "fades %d:%02d", s / 60, s % 60); txt(PNL_X, ROW_TOP, w);
    pill(PNL_X, 27, PNL_W, "LOOK UP!", blink);
    panelAim(tgtAlt, tgtAz);
  } else if (alert) {
    snprintf(w, sizeof w, "from %s", passFrom()); txt(PNL_X, ROW_TOP, w);
    pill(PNL_X, 27, PNL_W, "ISS READY", blink);
    int s = (int)(fmax(0, passAppears() - ms) / 1000.0 + 0.5);
    snprintf(w, sizeof w, "%d:%02d", s / 60, s % 60); txt(PNL_X, ROW_BIG, w, F_BIG);
  } else {
    bool up = tgtOk && tgtAlt >= 0, tag = panelTag(locked, up);
    if (k == K_ISS && !up && !tag) panelStation();
    else { panelNextPass(); drawName(k == K_ISS ? "ISS" : TG.name, PNL_X, PNL_W); if (!tag && tgtOk) panelAim(tgtAlt, tgtAz); }
  }
  showFrame();
}

void panelMiles(double mi, int X = PNL_X) {                                // how far, on the big line
  if (mi < 0.2) { txt(X, ROW_BIG, "Here!", F_NAME); return; }
  char b[12]; snprintf(b, sizeof b, mi < 10 ? "%.1f" : "%.0f", mi);
  txt(X, ROW_BIG, b, F_BIG); txt(X + textW(F_BIG, b) + 4, ROW_BIG, "mi", F_NAME);
}
// any other saved place: a big arrow pointing at it
void drawPlace(double ms) {
  oled.clearDisplay();
  double az, mi;
  bool ok = targetPlaceAim(TG, &az, &mi);
  drawDial(false);
  if (ok && mi >= 0.2) arrowAt(DIAL_X, DIAL_Y, nrm(az - corrUse()), 20, 10, 8);
  oled.fillCircle(DIAL_X, DIAL_Y, 2, C_ON);
  oled.fillRect(PNL_X - 3, 0, 128 - PNL_X + 3, 64, C_OFF);
  drawName(TG.name, PNL_X, PNL_W);
  if (ok) { char w[16]; if (mi >= 0.2) { snprintf(w, sizeof w, "to the %s", dir8(az)); txt(PNL_X, ROW_TOP, w); }
    if (!panelTag(!slewing(), true)) panelMiles(mi); }
  showFrame();
}
// the first place: a cartoon face on the left, which way and how far on the right
void drawHome(double ms) {
  oled.clearDisplay();
  oled.drawBitmap(-3, 5, FACE_BMP, 64, 64, C_ON);
  double az, mi; homeAim(&az, &mi);
  const int X = PNL_X + 6;                                    // the cartoon needs a little more room than the dial
  int w = drawName(PLC[0].name, X, PNL_W - 6);
  if (w <= PNL_W - 18) heart(X + w + 3, ROW_NAME - 9);
  if (mi >= 0.2) { char d[16]; snprintf(d, sizeof d, "to the %s", dir8(az)); smallRoom = 67; txt(X, ROW_TOP, d); smallRoom = 73; }
  if (!panelTag(!slewing(), true, X)) panelMiles(mi, X);
  showFrame();
}

void oledTick() {
  static uint32_t last = 0;
  if (i2cStop || millis() - last < 100) return;
  last = millis();
  if (!haveOled) { static uint32_t t = 0; if (millis() - t > 4000) { t = millis(); i2cFree(); oledStart(); if (haveOled) compassInit(); } return; }   // the screen didn't answer at power-up: keep trying
  i2cHealthTick();                                          // un-jam the screen wires if a power spike ever froze them
  scrFrame = millis() / 200;
  bool night = timeOk() && sunAlt < -6;                     // gentler at night
  if (night != oledDim) { oled.dim(night); oledDim = night; }
  static bool wasPass = false, invNow = false; static uint32_t flashUntil = 0;   // the screen flashes as a pass begins
  if (takeover && !wasPass) flashUntil = millis() + 2400;
  wasPass = takeover;
  bool inv = millis() < flashUntil && (scrFrame % 2) && !calRunning && ncState == NC_IDLE && millis() >= qrUntil;
  if (inv != invNow) { oled.invertDisplay(inv); invNow = inv; }
  if (otaState == 1 || otaState == 3) { drawUpdate(); return; }
  if (calRunning) { drawCalibrate(calPercent()); return; }
  if (millis() < calMsgUntil) { oledMsg("COMPASS", calMsg, calMsg2); return; }
  if (ncState != NC_IDLE) { drawNorthCheck(); return; }
  if (millis() < qrUntil && wifiUp) { drawQr(); return; }
  if (!isnan(turnAsk) && millis() < turnUntil) { drawTurned(turnAsk); return; }
  if (!timeOk()) { drawSplash(wifiUp ? "Setting the clock" : "No Wi-Fi yet"); showFrame(); return; }
  double ms = nowMs();
  if (!takeover && TG.kind == K_HOME) { drawHome(ms); return; }
  if (!takeover && TG.kind == K_PLACE) { drawPlace(ms); return; }
  drawMain(ms);
}
