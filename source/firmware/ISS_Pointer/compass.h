// compass.h  -  the compass math (no hardware here, so it can be tested on a computer).
//
// The compass has one job: notice that the case was turned since north was saved. Two things used to fool it:
//   * it was read while the light ring was drawing power (that current is itself a small magnet, and it was a
//     different size every time), and the reading still held bits of the arm's last move;
//   * the calibration used only the four most extreme readings, so one bad reading bent the whole thing.
// Now it is read only in a quiet moment (lights off, motors resting), from fresh readings, and the calibration
// fits a circle through every reading. It also judges its own answer: near a speaker or a magnet it says so.
#pragma once
#include <math.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

#define CMP_DEG 57.29577951f
static inline float cWrap(float d) { while (d > 180) d -= 360; while (d <= -180) d += 360; return d; }
static int cmpI16(const void* a, const void* b) { return (int)*(const int16_t*)a - (int)*(const int16_t*)b; }
static int cmpF(const void* a, const void* b) { float d = *(const float*)a - *(const float*)b; return d < 0 ? -1 : d > 0; }

// ------------------------------------------------------------------ fitting a circle (slightly squashed) through the readings
struct CompFit { bool ok = false; float ox = 0, oy = 0, rx = 1, ry = 1, rough = 1; };    // centre, size each way, how uneven (0.03 = 3%)

// Solves n equations with n unknowns (Gaussian elimination). m is n rows of n+1 numbers.
static bool cSolve(double* m, int n, double* out) {
  for (int c = 0; c < n; c++) {
    int p = c; for (int r = c + 1; r < n; r++) if (fabs(m[r * (n + 1) + c]) > fabs(m[p * (n + 1) + c])) p = r;
    if (fabs(m[p * (n + 1) + c]) < 1e-9) return false;
    if (p != c) for (int k = 0; k <= n; k++) { double t = m[p * (n + 1) + k]; m[p * (n + 1) + k] = m[c * (n + 1) + k]; m[c * (n + 1) + k] = t; }
    for (int r = 0; r < n; r++) if (r != c) { double f = m[r * (n + 1) + c] / m[c * (n + 1) + c]; for (int k = c; k <= n; k++) m[r * (n + 1) + k] -= f * m[c * (n + 1) + k]; }
  }
  for (int r = 0; r < n; r++) out[r] = m[r * (n + 1) + n] / m[r * (n + 1) + r];
  return true;
}
// how far a reading is from the fitted circle (0 = on it)
static inline float cOff(const CompFit& f, float x, float y) { float u = (x - f.ox) / f.rx, v = (y - f.oy) / f.ry; return sqrtf(u * u + v * v) - 1.0f; }

// squash = also allow the two directions to have different sizes (only sensible with a full turn of readings)
static CompFit compFit(const int16_t* x, const int16_t* y, int n, bool squash) {
  CompFit f; if (n < 6) return f;
  double mx = 0, my = 0, sp = 0; for (int i = 0; i < n; i++) { mx += x[i]; my += y[i]; } mx /= n; my /= n;
  for (int i = 0; i < n; i++) sp += hypot(x[i] - mx, y[i] - my); sp /= n; if (sp < 5) return f;
  for (int pass = 0; pass < 3; pass++) {                                      // fit, drop stray readings, fit again
    int k = squash ? 4 : 3; double m[20] = { 0 }, s[4]; int used = 0;
    for (int i = 0; i < n; i++) {
      if (pass && fabsf(cOff(f, x[i], y[i])) > fmaxf(3.0f * f.rough, 0.02f)) continue;
      double u = (x[i] - mx) / sp, v = (y[i] - my) / sp, a[5];
      if (squash) { a[0] = u * u; a[1] = v * v; a[2] = u; a[3] = v; a[4] = 1; } else { a[0] = u; a[1] = v; a[2] = 1; a[3] = u * u + v * v; }
      for (int r = 0; r < k; r++) for (int c = 0; c <= k; c++) m[r * (k + 1) + c] += a[r] * a[c];
      used++;
    }
    if (used < 6 || !cSolve(m, k, s)) return f;
    if (squash) {
      if (s[0] <= 0 || s[1] <= 0) return compFit(x, y, n, false);
      double u0 = -s[2] / (2 * s[0]), v0 = -s[3] / (2 * s[1]), q = 1 + s[0] * u0 * u0 + s[1] * v0 * v0, ru = sqrt(q / s[0]), rv = sqrt(q / s[1]);
      if (!(q > 0) || ru / rv > 1.35 || rv / ru > 1.35) return compFit(x, y, n, false);
      f.ox = mx + u0 * sp; f.oy = my + v0 * sp; f.rx = ru * sp; f.ry = rv * sp;
    } else {
      double u0 = s[0] / 2, v0 = s[1] / 2, q = s[2] + u0 * u0 + v0 * v0; if (!(q > 0)) return f;
      f.ox = mx + u0 * sp; f.oy = my + v0 * sp; f.rx = f.ry = sqrt(q) * sp;
    }
    double e = 0; int c = 0;                                                  // typical distance from the circle, strays left out
    for (int i = 0; i < n; i++) { float d = cOff(f, x[i], y[i]); if (pass && fabsf(d) > fmaxf(3.0f * f.rough, 0.02f)) continue; e += d * d; c++; }
    f.rough = c ? sqrt(e / c) : 1; f.ok = true;
  }
  return f;
}

// ------------------------------------------------------------------ calibrating: turn the case one full circle
// Readings are kept only when the case has really turned a little further, so stopping or turning unevenly does no
// harm, and it finishes when a full turn has been seen instead of when a clock runs out.
#define CAL_MAX 220
struct CompCalib {
  int16_t x[CAL_MAX], y[CAL_MAX]; int n; int16_t x0, x1, y0, y1; float turned, best; bool done;
  void begin() { n = 0; turned = best = 0; done = false; }
  static float ang(const CompFit& f, float x, float y) { return atan2f((y - f.oy) / f.ry, (x - f.ox) / f.rx) * CMP_DEG; }
  float sweep(const CompFit& f, int* gaps) const {                             // how far it has turned so far, and how many 30-degree slices were missed
    float t = 0, p = ang(f, x[0], y[0]); uint16_t seen = 0;
    for (int i = 0; i < n; i++) { float a = ang(f, x[i], y[i]); t += cWrap(a - p); p = a; seen |= 1 << ((int)((a + 180.0f) / 30.0f) % 12); }
    *gaps = 0; for (int i = 0; i < 12; i++) if (!(seen & (1 << i))) (*gaps)++;
    return t;
  }
  void add(int16_t rx, int16_t ry) {
    if (done) return;
    if (!n) { x0 = x1 = rx; y0 = y1 = ry; }
    else {
      float size = fmaxf(x1 - x0, y1 - y0), gap = fmaxf(12.0f, size * 0.025f);
      if (hypotf(rx - x[n - 1], ry - y[n - 1]) < gap) return;                  // hasn't turned any further yet
    }
    if (n >= CAL_MAX) { for (int i = 0; i < CAL_MAX / 2; i++) { x[i] = x[2 * i + 1]; y[i] = y[2 * i + 1]; } n = CAL_MAX / 2; }
    x[n] = rx; y[n] = ry; n++;
    if (rx < x0) x0 = rx; if (rx > x1) x1 = rx; if (ry < y0) y0 = ry; if (ry > y1) y1 = ry;
    if (n < 8 || fmaxf(x1 - x0, y1 - y0) < 60) return;
    CompFit f = compFit(x, y, n, false); if (!f.ok) return;
    int gaps; turned = sweep(f, &gaps);
    float p = fabsf(turned) / 365.0f * (1.0f - gaps / 14.0f); if (p > 0.99f && gaps) p = 0.99f;
    if (p > best) best = p > best + 0.12f ? best + 0.12f : p;                  // the first guesses are wild: never leap
    if (fabsf(turned) > 365.0f && !gaps) { done = true; best = 1; }
  }
  int percent() const { return (int)(best * 100.0f); }
  int sign() const { return turned >= 0 ? 1 : -1; }                            // which way the numbers ran for a clockwise turn
};

// ------------------------------------------------------------------ one quiet reading
struct CompRead {
  int16_t x[72], y[72]; int n;
  void begin() { n = 0; }
  void add(int16_t a, int16_t b) { if (n < 72) { x[n] = a; y[n] = b; n++; } }
  // heading (degrees), strength (1 = same as during calibration), shake (degrees of jitter)
  bool result(float ox, float oy, float sx, float sy, int sign, float* head, float* mag, float* shake) const {
    if (n < 12) return false;
    int16_t t[72]; memcpy(t, x, n * 2); qsort(t, n, 2, cmpI16); float mx = 0.5f * (t[(n - 1) / 2] + t[n / 2]);
    memcpy(t, y, n * 2); qsort(t, n, 2, cmpI16); float my = 0.5f * (t[(n - 1) / 2] + t[n / 2]);
    float u = (mx - ox) * sx, v = (my - oy) * sy; *mag = hypotf(u, v); if (*mag < 0.02f) return false;
    float h = atan2f(v, u) * CMP_DEG, d[72];
    for (int i = 0; i < n; i++) d[i] = fabsf(cWrap(atan2f((y[i] - oy) * sy, (x[i] - ox) * sx) * CMP_DEG - h));
    qsort(d, n, sizeof(float), cmpF); *shake = 1.48f * d[n / 2];
    h *= sign; *head = h < 0 ? h + 360 : h; return true;
  }
};

// ------------------------------------------------------------------ was the case turned?
#define TURN_MIN 10.0f                                                         // smaller than this is not worth mentioning
enum { TURN_NO, TURN_YES, TURN_UNSURE };                                       // same place / turned / something magnetic is confusing it
static inline int turnVerdict(float diff, float magNow, float magSaved, float shake) {
  float r = magSaved > 0 ? magNow / magSaved : 1;
  if (fabsf(diff) < TURN_MIN) return TURN_NO;
  if (shake > 5 || r < 0.75f || r > 1.33f) return TURN_UNSURE;
  return TURN_YES;
}
