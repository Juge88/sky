// Sky math for the ISS Pointer. A straight port of astro.js from the phone page,
// so the pointer and the app always agree. Times are Unix milliseconds (double).
#pragma once
#include <math.h>
#include <string.h>

static const double D2R = M_PI / 180.0, R2D = 180.0 / M_PI;
static const double RE_KM = 6371.0;

inline double nrm(double a) { a = fmod(a, 360.0); if (a < 0) a += 360.0; return a; }
inline double nrm180(double a) { a = nrm(a); return a > 180 ? a - 360 : a; }
inline double jdOf(double t) { return t / 86400000.0 + 2440587.5; }
inline double gmstOf(double t) { return nrm(280.46061837 + 360.98564736629 * (jdOf(t) - 2451545.0)); }

inline double kepE(double Mdeg, double e) {
  double M = Mdeg * D2R;
  double E = M + e * sin(M) * (1 + e * cos(M));
  for (int i = 0; i < 10; i++) {
    double dE = (E - e * sin(E) - M) / (1 - e * cos(E));
    E -= dE;
    if (fabs(dE) < 1e-10) break;
  }
  return E;
}

// ---------------------------------------------------------------- Sun, Moon, planets
enum BodyId { B_SUN = 0, B_MOON, B_MERCURY, B_VENUS, B_MARS, B_JUPITER, B_SATURN, B_COUNT };
static const char* BODY_KEY[B_COUNT]  = { "sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn" };
static const char* BODY_NAME[B_COUNT] = { "Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn" };

inline int bodyFromKey(const char* k) {
  for (int i = 0; i < B_COUNT; i++) if (!strcmp(k, BODY_KEY[i])) return i;
  return -1;
}

struct Eq { double ra, dec, dist, lon, lat, slon; };

inline void planetElements(int id, double d, double* o) {   // N, i, w, a, e, M
  switch (id) {
    case B_MERCURY: o[0] = 48.3313 + 3.24587e-5 * d; o[1] = 7.0047 + 5e-8 * d; o[2] = 29.1241 + 1.01444e-5 * d; o[3] = 0.387098; o[4] = 0.205635 + 5.59e-10 * d; o[5] = 168.6562 + 4.0923344368 * d; break;
    case B_VENUS:   o[0] = 76.6799 + 2.4659e-5 * d; o[1] = 3.3946 + 2.75e-8 * d; o[2] = 54.891 + 1.38374e-5 * d; o[3] = 0.72333; o[4] = 0.006773 - 1.302e-9 * d; o[5] = 48.0052 + 1.6021302244 * d; break;
    case B_MARS:    o[0] = 49.5574 + 2.11081e-5 * d; o[1] = 1.8497 - 1.78e-8 * d; o[2] = 286.5016 + 2.92961e-5 * d; o[3] = 1.523688; o[4] = 0.093405 + 2.516e-9 * d; o[5] = 18.6021 + 0.5240207766 * d; break;
    case B_JUPITER: o[0] = 100.4542 + 2.76854e-5 * d; o[1] = 1.303 - 1.557e-7 * d; o[2] = 273.8777 + 1.64505e-5 * d; o[3] = 5.20256; o[4] = 0.048498 + 4.469e-9 * d; o[5] = 19.895 + 0.0830853001 * d; break;
    default:        o[0] = 113.6634 + 2.3898e-5 * d; o[1] = 2.4886 - 1.081e-7 * d; o[2] = 339.3939 + 2.97661e-5 * d; o[3] = 9.55475; o[4] = 0.055546 - 9.499e-9 * d; o[5] = 316.967 + 0.0334442282 * d; break;
  }
}

struct SunE { double lon, r, M, w; };
inline SunE sunEcl(double d) {
  double w = 282.9404 + 4.70935e-5 * d, e = 0.016709 - 1.151e-9 * d, M = 356.047 + 0.9856002585 * d;
  double E = kepE(M, e), xv = cos(E) - e, yv = sqrt(1 - e * e) * sin(E);
  SunE s; s.lon = nrm(atan2(yv, xv) * R2D + w); s.r = hypot(xv, yv); s.M = M; s.w = w;
  return s;
}

inline Eq eclToEq(double lon, double lat, double r, double d) {
  double L = lon * D2R, B = lat * D2R;
  double x = r * cos(L) * cos(B), y = r * sin(L) * cos(B), z = r * sin(B);
  double ec = (23.4393 - 3.563e-7 * d) * D2R;
  double ye = y * cos(ec) - z * sin(ec), ze = y * sin(ec) + z * cos(ec);
  Eq q; q.ra = nrm(atan2(ye, x) * R2D); q.dec = atan2(ze, hypot(x, ye)) * R2D; q.dist = r;
  q.lon = lon; q.lat = lat; q.slon = 0;
  return q;
}

inline void helio(int id, double d, double* out3) {
  double el[6]; planetElements(id, d, el);
  double N = el[0], inc = el[1], w = el[2], a = el[3], e = el[4], M = el[5];
  double E = kepE(M, e);
  double xv = a * (cos(E) - e), yv = a * sqrt(1 - e * e) * sin(E);
  double v = atan2(yv, xv) * R2D, r = hypot(xv, yv);
  double Nr = N * D2R, ir = inc * D2R, vw = (v + w) * D2R;
  double xh = r * (cos(Nr) * cos(vw) - sin(Nr) * sin(vw) * cos(ir));
  double yh = r * (sin(Nr) * cos(vw) + cos(Nr) * sin(vw) * cos(ir));
  double zh = r * sin(vw) * sin(ir);
  double lon = atan2(yh, xh) * R2D, lat = atan2(zh, hypot(xh, yh)) * R2D;
  if (id == B_JUPITER || id == B_SATURN) {
    double ej[6], es[6]; planetElements(B_JUPITER, d, ej); planetElements(B_SATURN, d, es);
    double Mj = ej[5], Ms = es[5];
    auto s = [](double x) { return sin(x * D2R); };
    auto c = [](double x) { return cos(x * D2R); };
    if (id == B_JUPITER)
      lon += -0.332 * s(2 * Mj - 5 * Ms - 67.6) - 0.056 * s(2 * Mj - 2 * Ms + 21) + 0.042 * s(3 * Mj - 5 * Ms + 21) - 0.036 * s(Mj - 2 * Ms) + 0.022 * c(Mj - Ms) + 0.023 * s(2 * Mj - 3 * Ms + 52) - 0.016 * s(Mj - 5 * Ms - 69);
    else {
      lon += 0.812 * s(2 * Mj - 5 * Ms - 67.6) - 0.229 * c(2 * Mj - 4 * Ms - 2) + 0.119 * s(Mj - 2 * Ms - 3) + 0.046 * s(2 * Mj - 6 * Ms - 69) + 0.014 * s(Mj - 3 * Ms + 32);
      lat += -0.02 * c(2 * Mj - 4 * Ms - 2) + 0.018 * s(2 * Mj - 6 * Ms - 49);
    }
    double L = lon * D2R, B = lat * D2R;
    xh = r * cos(L) * cos(B); yh = r * sin(L) * cos(B); zh = r * sin(B);
  }
  out3[0] = xh; out3[1] = yh; out3[2] = zh;
}

inline void moonEcl(double d, double* lonO, double* latO, double* rO) {
  double N = 125.1228 - 0.0529538083 * d, inc = 5.1454, w = 318.0634 + 0.1643573223 * d, e = 0.0549, M = 115.3654 + 13.0649929509 * d, a = 60.2666;
  double E0 = kepE(M, e), xv = a * (cos(E0) - e), yv = a * sqrt(1 - e * e) * sin(E0), v = atan2(yv, xv) * R2D;
  double r = hypot(xv, yv);
  double Nr = N * D2R, ir = inc * D2R, vw = (v + w) * D2R;
  double xh = r * (cos(Nr) * cos(vw) - sin(Nr) * sin(vw) * cos(ir));
  double yh = r * (sin(Nr) * cos(vw) + cos(Nr) * sin(vw) * cos(ir));
  double zh = r * sin(vw) * sin(ir);
  double lon = atan2(yh, xh) * R2D, lat = atan2(zh, hypot(xh, yh)) * R2D;
  SunE sn = sunEcl(d);
  double Ms = sn.M, Ls = Ms + sn.w, Lm = M + w + N, Dd = Lm - Ls, F = Lm - N, Mm = M;
  auto s = [](double x) { return sin(x * D2R); };
  auto c = [](double x) { return cos(x * D2R); };
  lon += -1.274 * s(Mm - 2 * Dd) + 0.658 * s(2 * Dd) - 0.186 * s(Ms) - 0.059 * s(2 * Mm - 2 * Dd) - 0.057 * s(Mm - 2 * Dd + Ms) + 0.053 * s(Mm + 2 * Dd) + 0.046 * s(2 * Dd - Ms) + 0.041 * s(Mm - Ms) - 0.035 * s(Dd) - 0.031 * s(Mm + Ms) - 0.015 * s(2 * F - 2 * Dd) + 0.011 * s(Mm - 4 * Dd);
  lat += -0.173 * s(F - 2 * Dd) - 0.055 * s(Mm - F - 2 * Dd) - 0.046 * s(Mm + F - 2 * Dd) + 0.033 * s(F + 2 * Dd) + 0.017 * s(2 * Mm + F);
  r += -0.58 * c(Mm - 2 * Dd) - 0.46 * c(2 * Dd);
  *lonO = nrm(lon); *latO = lat; *rO = r;
}

inline Eq bodyEq(int id, double t) {
  double d = jdOf(t) - 2451543.5;
  SunE sn = sunEcl(d);
  if (id == B_SUN) { Eq q = eclToEq(sn.lon, 0, sn.r, d); q.lon = sn.lon; return q; }
  if (id == B_MOON) {
    double lon, lat, r; moonEcl(d, &lon, &lat, &r);
    Eq q = eclToEq(lon, lat, r, d); q.lon = lon; q.lat = lat; q.slon = sn.lon; return q;
  }
  double h[3]; helio(id, d, h);
  double xs = sn.r * cos(sn.lon * D2R), ys = sn.r * sin(sn.lon * D2R);
  double xg = h[0] + xs, yg = h[1] + ys, zg = h[2], r = sqrt(xg * xg + yg * yg + zg * zg);
  return eclToEq(atan2(yg, xg) * R2D, asin(zg / r) * R2D, r, d);
}

// Moon: lit fraction (0..1) and whether it is waxing, for the OLED icon.
inline void moonPhase(double t, double* illum, bool* waxing) {
  Eq q = bodyEq(B_MOON, t);
  double el = nrm(q.lon - q.slon);
  *illum = (1 - cos(el * D2R) * cos(q.lat * D2R)) / 2;
  *waxing = el < 180;
}

// Sky position of an RA/Dec (degrees) for an observer; topoDist > 0 applies the Moon's parallax.
inline void eqToHz(double ra, double dec, double topoDist, double t, double lat, double lon, double* az, double* alt) {
  double lst = gmstOf(t) + lon, sl = sin(lat * D2R), cl = cos(lat * D2R);
  double H = (lst - ra) * D2R, dr = dec * D2R, sd = sin(dr), cd = cos(dr), cH = cos(H);
  double a = asin(sd * sl + cd * cl * cH) * R2D;
  *az = nrm(atan2(sin(H), cH * sl - (sd / cd) * cl) * R2D + 180);
  if (topoDist > 0) a -= asin(1 / topoDist) * R2D * cos(a * D2R);
  *alt = a;
}

inline void bodyHz(int id, double t, double lat, double lon, double* az, double* alt) {
  Eq q = bodyEq(id, t);
  eqToHz(q.ra, q.dec, id == B_MOON ? q.dist : 0, t, lat, lon, az, alt);
}

// ---------------------------------------------------------------- the real ISS (from a TLE)
struct IssEl { bool ok; double inc, raan, ecc, argp, ma, n, epoch; };   // degrees, rev/day, epoch in Unix ms

struct IssState { double lat, lon, alt, az, el, range, ex, ey, ez; };

inline void issEci(const IssEl& e, double t, double* X, double* Y, double* Z) {
  const double MU = 398600.4418, J2 = 1.08263e-3;
  double dts = (t - e.epoch) / 1000.0;
  double n = e.n * 2 * M_PI / 86400.0, a = cbrt(MU / (n * n)), ec = e.ecc, p = a * (1 - ec * ec);
  double k = (RE_KM / p) * (RE_KM / p), ci = cos(e.inc * D2R), si = sin(e.inc * D2R);
  double raan = e.raan * D2R + (-1.5 * J2 * k * n * ci) * dts;
  double argp = e.argp * D2R + (0.75 * J2 * k * n * (5 * ci * ci - 1)) * dts;
  double M = e.ma * D2R + (n * (1 + 0.75 * J2 * k * sqrt(1 - ec * ec) * (3 * ci * ci - 1))) * dts;
  double E = kepE(M * R2D, ec);
  double xo = a * (cos(E) - ec), yo = a * sqrt(1 - ec * ec) * sin(E), r = hypot(xo, yo), u = argp + atan2(yo, xo);
  double co = cos(raan), so = sin(raan);
  *X = r * (co * cos(u) - so * ci * sin(u));
  *Y = r * (so * cos(u) + co * ci * sin(u));
  *Z = r * si * sin(u);
}

inline IssState issState(const IssEl& e, double t, double lat, double lon) {
  double X, Y, Z; issEci(e, t, &X, &Y, &Z);
  double rs = sqrt(X * X + Y * Y + Z * Z);
  double la = asin(Z / rs) * R2D, lo = nrm180(atan2(Y, X) * R2D - gmstOf(t));
  double cl = cos(la * D2R), sx = rs * cl * cos(lo * D2R), sy = rs * cl * sin(lo * D2R), sz = rs * sin(la * D2R);
  double p = lat * D2R, l = lon * D2R;
  double ox = RE_KM * cos(p) * cos(l), oy = RE_KM * cos(p) * sin(l), oz = RE_KM * sin(p);
  double dx = sx - ox, dy = sy - oy, dz = sz - oz, range = sqrt(dx * dx + dy * dy + dz * dz);
  double E = -sin(l) * dx + cos(l) * dy;
  double N = -sin(p) * cos(l) * dx - sin(p) * sin(l) * dy + cos(p) * dz;
  double U = cos(p) * cos(l) * dx + cos(p) * sin(l) * dy + sin(p) * dz;
  IssState s;
  s.lat = la; s.lon = lo; s.alt = rs - RE_KM; s.az = nrm(atan2(E, N) * R2D); s.el = asin(U / range) * R2D; s.range = range;
  s.ex = X; s.ey = Y; s.ez = Z;
  return s;
}

inline bool issSunlit(double t, const IssState& st) {
  Eq s = bodyEq(B_SUN, t);
  double a = s.ra * D2R, b = s.dec * D2R;
  double sv[3] = { cos(b) * cos(a), cos(b) * sin(a), sin(b) };
  double dot = st.ex * sv[0] + st.ey * sv[1] + st.ez * sv[2];
  if (dot >= 0) return true;
  double px = st.ex - dot * sv[0], py = st.ey - dot * sv[1], pz = st.ez - dot * sv[2];
  return sqrt(px * px + py * py + pz * pz) > RE_KM;
}

// Days since 1970-01-01 for a civil date (Howard Hinnant's algorithm).
inline long daysFromCivil(int y, int m, int d) {
  y -= m <= 2;
  long era = (y >= 0 ? y : y - 399) / 400;
  unsigned yoe = (unsigned)(y - era * 400);
  unsigned doy = (153 * (m + (m > 2 ? -3 : 9)) + 2) / 5 + d - 1;
  unsigned doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
  return era * 146097 + (long)doe - 719468;
}
