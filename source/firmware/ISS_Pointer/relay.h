// relay.h  -  lets the online app (juge88.github.io/sky) reach this pointer from anywhere.
//
// How it works:
//   * The pointer keeps one secure connection open to a free public MQTT "relay" (HiveMQ, with EMQX as the spare).
//   * The app connects to the same relay. It sends the same requests the local page sends ("/api/state", "/api/point" ...).
//   * Every message is locked with AES-256-GCM using a key made from this pointer's link code, so nobody else on the
//     public relay can read the location, photos or anything else, or send commands.
//   * A request is handed to this pointer's own web server (127.0.0.1), so the page and the app share one set of handlers.
//   * "/api/ota" asks the pointer to download new software from the GitHub site and install it (updates from anywhere).
//
// The link code: 16 letters/digits made once on first start and saved. The OLED QR code opens
// https://juge88.github.io/sky/k/<code>, which links the app on that phone to this pointer.
#pragma once
#include "PubSubClient.h"
#include <HTTPUpdate.h>
#include <esp_random.h>
#include <esp_heap_caps.h>
#include <mbedtls/gcm.h>
#include <mbedtls/md.h>

#define RELAY_SITE   "https://juge88.github.io/sky/"
#define RELAY_BUF    34000                    // biggest message: a place photo (30,000 characters) plus a little
static const char* const RELAY_HOSTS[2] = { "broker.hivemq.com", "broker.emqx.io" };

char rlCode[17] = "";                         // the link code
uint8_t rlKey[32];                            // AES key made from the code
char rlBase[32] = "";                         // "gptr/<20 hex>" made from the code (the code itself never goes on the relay)
volatile bool rlUp = false;                   // connected to the relay right now
volatile int otaState = 0;                    // 0 idle, 1 downloading/installing, 2 failed, 3 done (restarting)
volatile int otaPct = 0;                      // how much has arrived (0-100)
char otaUrl[160] = "";
volatile bool otaReq = false;
char otaErr[80] = "";

WiFiClientSecure rlNet;
PubSubClient rlMqtt(rlNet);
static uint8_t* rlPend = nullptr;            // one request waiting to be handled (copied out of the MQTT buffer)
static unsigned rlPendLen = 0;
static portMUX_TYPE rlMux = portMUX_INITIALIZER_UNLOCKED;

static void sha256(const char* a, const char* b, uint8_t out[32]) {
  const mbedtls_md_info_t* md = mbedtls_md_info_from_type(MBEDTLS_MD_SHA256);
  mbedtls_md_context_t c; mbedtls_md_init(&c); mbedtls_md_setup(&c, md, 0);
  mbedtls_md_starts(&c); mbedtls_md_update(&c, (const uint8_t*)a, strlen(a)); mbedtls_md_update(&c, (const uint8_t*)b, strlen(b));
  mbedtls_md_finish(&c, out); mbedtls_md_free(&c);
}

void relayInit() {
  prefs.begin("iss", false);
  String c = prefs.getString("rkey", "");
  if (c.length() != 16) {                                   // first start: make a code (80 random bits, base32)
    static const char A[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    c = ""; for (int i = 0; i < 16; i++) c += A[esp_random() & 31];
    prefs.putString("rkey", c);
  }
  prefs.end();
  strlcpy(rlCode, c.c_str(), sizeof rlCode);
  sha256("gptr-key:", rlCode, rlKey);
  uint8_t t[32]; sha256("gptr-topic:", rlCode, t);
  strcpy(rlBase, "gptr/"); for (int i = 0; i < 10; i++) sprintf(rlBase + 5 + i * 2, "%02x", t[i]);
}

// AES-GCM. A message on the relay = 12-byte nonce + locked text + 16-byte tag.
static bool rlOpen(uint8_t* m, unsigned n, unsigned* outLen) {          // unlocks in place; the text starts at m + 12
  if (n < 29) return false;
  mbedtls_gcm_context g; mbedtls_gcm_init(&g); mbedtls_gcm_setkey(&g, MBEDTLS_CIPHER_ID_AES, rlKey, 256);
  unsigned L = n - 28;
  int r = mbedtls_gcm_auth_decrypt(&g, L, m, 12, nullptr, 0, m + 12 + L, 16, m + 12, m + 12);
  mbedtls_gcm_free(&g);
  if (r) return false;
  *outLen = L; return true;
}
static bool rlSend(const char* sub, const String& text) {               // locks and publishes
  unsigned L = text.length();
  uint8_t* m = (uint8_t*)malloc(L + 28); if (!m) return false;
  for (int i = 0; i < 12; i += 4) { uint32_t r = esp_random(); memcpy(m + i, &r, 4); }
  mbedtls_gcm_context g; mbedtls_gcm_init(&g); mbedtls_gcm_setkey(&g, MBEDTLS_CIPHER_ID_AES, rlKey, 256);
  mbedtls_gcm_crypt_and_tag(&g, MBEDTLS_GCM_ENCRYPT, L, m, 12, nullptr, 0, (const uint8_t*)text.c_str(), m + 12, 16, m + 12 + L);
  mbedtls_gcm_free(&g);
  char t[40]; snprintf(t, sizeof t, "%s/%s", rlBase, sub);
  bool ok = rlMqtt.beginPublish(t, L + 28, false) && rlMqtt.write(m, L + 28) == L + 28 && rlMqtt.endPublish();
  free(m); return ok;
}

static void rlOnMsg(char* topic, uint8_t* p, unsigned n) {
  if (n > RELAY_BUF) return;
  uint8_t* c = (uint8_t*)malloc(n); if (!c) return;
  memcpy(c, p, n);
  portENTER_CRITICAL(&rlMux);
  uint8_t* old = rlPend; rlPend = c; rlPendLen = n;           // a newer request replaces one not yet handled
  portEXIT_CRITICAL(&rlMux);
  if (old) free(old);
}

// One request: "id\ntime\nMETHOD\n/path?query\ncontent-type\nbody". Answer: "id\nstatus\ncontent-type\nbody".
static void rlHandle(uint8_t* m, unsigned n) {
  unsigned L;
  if (!rlOpen(m, n, &L)) return;                              // not locked with our key: ignore it
  char* s = (char*)m + 12; s[L] = 0;                          // (there are 16 tag bytes after it, so this is safe)
  char* f[5]; char* q = s;
  for (int i = 0; i < 5; i++) { f[i] = q; q = strchr(q, '\n'); if (!q) return; *q++ = 0; }
  const char *id = f[0], *method = f[2], *path = f[3], *ctype = f[4], *body = q;
  double t = atof(f[1]);
  if (timeOk() && fabs(nowMs() - t) > 300000) return;         // too old (or replayed later): ignore
  static char seen[6][12]; static int seenAt = 0;              // ignore the same request twice
  for (int i = 0; i < 6; i++) if (!strncmp(seen[i], id, 11)) return;
  strlcpy(seen[seenAt], id, 12); seenAt = (seenAt + 1) % 6;
  if (path[0] != '/') return;

  HTTPClient h; h.setTimeout(6000); h.setReuse(false);
  String url = String("http://127.0.0.1") + path;
  int code = -1; String resp, rtype = "text/plain";
  if (h.begin(url)) {
    const char* hk[] = { "Content-Type" }; h.collectHeaders(hk, 1);
    if (!strcmp(method, "POST")) { h.addHeader("Content-Type", *ctype ? ctype : "application/json"); code = h.POST((uint8_t*)body, strlen(body)); }
    else code = h.GET();
    if (code > 0) { resp = h.getString(); if (h.hasHeader("Content-Type")) rtype = h.header("Content-Type"); }
    h.end();
  }
  String out; out.reserve(resp.length() + 48);
  out += id; out += '\n'; out += code; out += '\n'; out += rtype; out += '\n'; out += resp;
  resp = String();
  rlSend("r", out);
}

// One secure connection at a time: each one needs about 32 KB, and this board has room for only one next to
// everything else. So before downloading new software or orbit data, hang up the relay and free its big
// message buffer; afterwards the buffer comes back and the task loop reconnects by itself.
static void rlPause() {
  if (rlMqtt.connected()) rlMqtt.disconnect();
  rlNet.stop(); rlUp = false;
  rlMqtt.setBufferSize(256);
}
static void rlResume() {
  if (!rlMqtt.setBufferSize(RELAY_BUF) && !rlMqtt.setBufferSize(16384)) rlMqtt.setBufferSize(4096);
}
static void memNote(char* out, size_t n, const char* what) {
  snprintf(out, n, "%s (memory %uk, %uk)", what, (unsigned)(ESP.getFreeHeap() / 1024), (unsigned)(heap_caps_get_largest_free_block(MALLOC_CAP_8BIT) / 1024));
}
static void doOta() {
  otaState = 1; otaErr[0] = 0; otaPct = 0;
  rlPause();
  httpUpdate.onProgress([](int got, int all) { otaPct = all > 0 ? (int)((int64_t)got * 100 / all) : 0; });
  httpUpdate.rebootOnUpdate(false);
  httpUpdate.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS);
  for (int attempt = 0; attempt < 3; attempt++) {              // a hiccup on the network: try again
    {
      WiFiClientSecure c; c.setInsecure(); c.setHandshakeTimeout(20);   // the download is checked by the ESP32 itself before it is used
      t_httpUpdate_return r = httpUpdate.update(c, otaUrl);
      if (r == HTTP_UPDATE_OK) { otaState = 3; safeRestart(1500); }
      memNote(otaErr, sizeof otaErr, httpUpdate.getLastErrorString().c_str());
    }
    delay(3000);
  }
  otaState = 2;
  rlResume();
}
// Fresh orbit data for the space station (the loop asks for it; tleCollect() in the loop picks it up).
static void doTle() {
  rlPause();
  bool ok = false;
  for (int attempt = 0; attempt < 2 && !ok; attempt++) {
    {
      WiFiClientSecure c; c.setInsecure(); c.setHandshakeTimeout(20);
      HTTPClient h; h.setConnectTimeout(10000); h.setTimeout(10000);
      if (h.begin(c, "https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=TLE")) {
        if (h.GET() == 200) {
          String body = h.getString(), l1, l2; int p = 0;
          while (p < (int)body.length()) {
            int q = body.indexOf('\n', p); if (q < 0) q = body.length();
            String ln = body.substring(p, q); ln.trim();
            if (ln.startsWith("1 25544")) l1 = ln;
            if (ln.startsWith("2 25544")) l2 = ln;
            p = q + 1;
          }
          if (l1.length() >= 69 && l2.length() >= 69) { strlcpy(tleL1, l1.c_str(), sizeof tleL1); strlcpy(tleL2, l2.c_str(), sizeof tleL2); ok = true; }
        }
        h.end();
      }
    }
    if (!ok) delay(2000);
  }
  tleJob = ok ? 2 : 3;
  rlResume();
}

// Runs on its own (core 0) so the arm, lights and screen never wait for the internet.
static void relayTask(void*) {
  int host = 0, fails = 0; uint32_t waitMs = 2000;
  rlMqtt.setBufferSize(RELAY_BUF);
  rlMqtt.setKeepAlive(30); rlMqtt.setSocketTimeout(10);
  rlMqtt.setCallback(rlOnMsg);
  char tOn[40], tQ[40]; snprintf(tOn, sizeof tOn, "%s/on", rlBase); snprintf(tQ, sizeof tQ, "%s/q", rlBase);
  for (;;) {
    if (otaReq) { otaReq = false; doOta(); }
    if (tleJob == 1 && WiFi.status() == WL_CONNECTED) doTle();
    if (WiFi.status() != WL_CONNECTED) { rlUp = false; delay(1000); continue; }
    if (!rlMqtt.connected()) {
      rlUp = false;
      rlNet.setInsecure();
      rlMqtt.setServer(RELAY_HOSTS[host], 8883);
      char cid[24]; snprintf(cid, sizeof cid, "gptr-%08lx", (unsigned long)esp_random());
      if (rlMqtt.connect(cid, nullptr, nullptr, tOn, 1, true, "0") && rlMqtt.subscribe(tQ, 0)) {
        rlMqtt.publish(tOn, "1", true);
        rlUp = true; fails = 0; waitMs = 2000;
      } else {
        rlNet.stop();
        if (++fails >= 2) { fails = 0; host ^= 1; }           // try the other relay
        uint32_t until = millis() + waitMs; waitMs = std::min<uint32_t>(waitMs * 2, 60000);
        while ((int32_t)(until - millis()) > 0 && !otaReq && tleJob != 1) delay(200);
        continue;
      }
    }
    rlMqtt.loop();
    portENTER_CRITICAL(&rlMux);
    uint8_t* m = rlPend; unsigned n = rlPendLen; rlPend = nullptr;
    portEXIT_CRITICAL(&rlMux);
    if (m) { rlHandle(m, n); free(m); }
    else delay(15);
  }
}

void relayStart() { xTaskCreatePinnedToCore(relayTask, "relay", 16384, nullptr, 1, nullptr, 0); }

// ---- the local page and the relay both reach these
void handleLink() {
  String j = String("{\"code\":\"") + rlCode + "\",\"url\":\"" RELAY_SITE "#k=" + rlCode + "\",\"relay\":" + (rlUp ? "true" : "false") + "}";
  server.send(200, "application/json", j);
}
void handleOta() {                                           // body: {"url":"https://juge88.github.io/sky/fw/....bin"}
  String b = server.arg("plain");
  int i = b.indexOf("\"url\":\""); if (i < 0) { server.send(400, "application/json", "{\"ok\":false,\"why\":\"no url\"}"); return; }
  i += 7; int e = b.indexOf('"', i);
  String u = b.substring(i, e);
  if (!u.startsWith(RELAY_SITE "fw/") || !u.endsWith(".bin") || u.length() >= sizeof otaUrl) { server.send(400, "application/json", "{\"ok\":false,\"why\":\"not our site\"}"); return; }
  if (otaState == 1) { server.send(200, "application/json", "{\"ok\":true,\"busy\":true}"); return; }
  strlcpy(otaUrl, u.c_str(), sizeof otaUrl); otaReq = true;
  server.send(200, "application/json", "{\"ok\":true}");
}
