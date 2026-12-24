// motion.h  -  how the arm moves (pure math, no hardware here, so it can be tested on a computer).
//
// Every move speeds up gently, cruises, and slows down to a real stop, so a 2-degree nudge is one quick smooth
// swing. (v25: the old math crept through the last 4 degrees, and a micro servo turns a creep into little clicks.)
// The result is then rounded off (Smoother), so starts and stops never kick the brass rod into a wobble.
// A target that is moving (the space station, a satellite) is followed continuously at its own speed, not in hops.
#pragma once
#include <math.h>
#include <stdint.h>

struct MAxis { float pos = 90, vel = 0; };

static inline float mclamp(float v, float a, float b) { return v < a ? a : (v > b ? b : v); }

// The fastest speed from which the arm can still stop in 'e' degrees, counted in whole time steps, so it lands
// exactly on the goal: no overshoot, no creeping tail.
static inline float stopSpeed(float e, float brake, float dt) {
  float h = 0.5f * brake * dt;
  return fminf(sqrtf(h * h + 2.0f * brake * e) - h, e / dt);
}

// One time step (dt seconds) of one motor toward 'goal', which itself moves at 'ff' degrees per second.
//   vmax: top speed (the Arm speed setting)   acc: how fast it may speed up (deg/s^2); it brakes a little softer
#define BRAKE_PART 0.6f
static inline void axisStep(MAxis& a, float goal, float ff, float vmax, float acc, float dt) {
  float err = goal - a.pos, corr = fminf(vmax, stopSpeed(fabsf(err), BRAKE_PART * acc, dt));
  float want = mclamp(ff + copysignf(corr, err), -vmax - fabsf(ff), vmax + fabsf(ff));
  a.vel += mclamp(want - a.vel, -acc * dt, acc * dt);
  a.pos += a.vel * dt;
  if (ff == 0.0f && fabsf(goal - a.pos) < 0.02f && fabsf(a.vel) <= acc * dt) { a.pos = goal; a.vel = 0; }   // landed
}

// Bring a motor to a smooth stop where it is (used when one motor has to wait for the other).
static inline void axisWait(MAxis& a, float acc, float dt) {
  a.vel -= mclamp(a.vel, -BRAKE_PART * acc * dt, BRAKE_PART * acc * dt);
  a.pos += a.vel * dt;
}

// Averages the last few positions. That turns every sudden change of speed into a soft S-curve, and because the
// window is about one swing of the rod long, the push that starts a wobble is cancelled by the push that follows it.
#define SMOOTH_N 9
struct Smoother {
  float b[SMOOTH_N]; int i = 0;
  void reset(float v) { for (int k = 0; k < SMOOTH_N; k++) b[k] = v; }
  float step(float v) { b[i] = v; i = (i + 1) % SMOOTH_N; float s = 0; for (int k = 0; k < SMOOTH_N; k++) s += b[k] - v; return v + s / SMOOTH_N; }
};

// ---- both motors together
#define HOLD_BAND 0.5f     // a still target may drift this far (deg) before the arm re-aims, so a resting arm stays quiet
#define TRACK_ON  0.12f    // a target faster than this (deg/s) is followed continuously...
#define TRACK_OFF 0.06f    // ...until it is slower than this
#define AWAKE_MIN 0.03f    // and while it moves faster than this, the motors stay awake between small corrections

struct MGoal { float p = 90, t = 90, vp = 0, vt = 0; uint32_t at = 0; };   // where the arm should be, how fast that moves, and when it was worked out
struct MState {
  MAxis P, T; bool flipping = false, holding = true, following = false;
  Smoother sp, st; float outP = 90, outT = 90;                             // what the motors are told (after rounding off)
  void begin(float p, float t) { P.pos = outP = p; T.pos = outT = t; P.vel = T.vel = 0; sp.reset(p); st.reset(t); }
};

static inline bool motionPlan(MState& s, const MGoal& g, uint32_t now, float vmax, float dt) {
  float acc = mclamp(vmax * 3.5f, 200.0f, 900.0f), speed = fabsf(g.vp) + fabsf(g.vt);
  bool moving = s.following = speed > (s.following ? TRACK_OFF : TRACK_ON);
  float ahead = mclamp((float)(int32_t)(now - g.at) / 1000.0f, 0.0f, 1.5f);    // the goal was worked out a moment ago: carry it forward
  if (moving) ahead += 0.5f * (SMOOTH_N - 1) * dt;                             // ...and make up for the rounding-off, which runs a touch behind
  float gp = mclamp(g.p + g.vp * ahead, 0.0f, 180.0f), gt = mclamp(g.t + g.vt * ahead, 0.0f, 180.0f);
  if (s.holding) {
    if (!moving && fabsf(gp - s.P.pos) < HOLD_BAND && fabsf(gt - s.T.pos) < HOLD_BAND) return false;
    s.holding = false;
  }
  float pF = moving && gp > 0.0f && gp < 180.0f ? g.vp : 0.0f, tF = moving && gt > 0.0f && gt < 180.0f ? g.vt : 0.0f;
  bool turn = true, tilt = true;                                               // which motor may move right now
  // Crossing to the other half of the sky: straight up, turn, then down, so it never sweeps through odd directions.
  if (!s.flipping && (gt - 90.0f) * (s.T.pos - 90.0f) < 0.0f && fabsf(gp - s.P.pos) > 3.0f) s.flipping = true;
  if (s.flipping) {
    if (fabsf(s.T.pos - 90.0f) > 2.0f) turn = false;
    else if (fabsf(gp - s.P.pos) < 1.5f) s.flipping = false;
  } else if (!moving && fabsf(gp - s.P.pos) > 4.0f) tilt = false;              // a big turn: turn first, then tilt
  if (turn) axisStep(s.P, gp, pF, vmax, acc, dt); else axisWait(s.P, acc, dt);
  if (s.flipping) axisStep(s.T, 90.0f, 0.0f, vmax, acc, dt);
  else if (tilt) axisStep(s.T, gt, tF, vmax, acc, dt); else axisWait(s.T, acc, dt);
  if (!moving && !s.flipping && s.P.pos == gp && s.T.pos == gt) s.holding = true;    // landed on a still target
  return true;
}

// One step for both motors; send outP and outT to them. Returns true while the arm is moving or following a moving target.
static inline bool motionStep(MState& s, const MGoal& g, uint32_t now, float vmax, float dt) {
  bool busy = motionPlan(s, g, now, vmax, dt);
  float p = s.sp.step(s.P.pos), t = s.st.step(s.T.pos);
  busy = busy || fabsf(p - s.outP) > 1e-4f || fabsf(t - s.outT) > 1e-4f;
  s.outP = p; s.outT = t;
  return busy || fabsf(g.vp) + fabsf(g.vt) > AWAKE_MIN;
}
