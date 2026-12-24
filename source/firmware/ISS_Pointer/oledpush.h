// oledpush.h  -  sends the picture to the little screen, but only the parts that changed.
// The old way sent all 1,024 bytes every time (about 25 ms with everything else waiting). Most frames change a few
// dozen bytes, so now the animation can run twice as fast and still cost less.
// One strip per frame is always sent in full, so a speck left by an electrical glitch heals itself within a second.
#pragma once
#include <stdint.h>
#include <string.h>

struct ScreenPush {
  uint8_t shown[1024]; bool known = false; uint8_t roll = 0; uint32_t bytes = 0;     // what the screen is showing now
  void forget() { known = false; }
  // send(data, n): one I2C message to the screen (data[0] is the control byte). Returns false if the screen didn't answer.
  template <class F> bool push(const uint8_t* b, F send) {
    roll = (roll + 1) & 7;
    for (int p = 0; p < 8; p++) {
      const uint8_t* n = b + p * 128; uint8_t* o = shown + p * 128;
      int a = 0, z = 127;
      if (known && p != roll) {
        while (a < 128 && n[a] == o[a]) a++;
        if (a == 128) continue;                                                      // this strip is already right
        while (n[z] == o[z]) z--;
      }
      const uint8_t win[7] = { 0x00, 0x22, (uint8_t)p, (uint8_t)p, 0x21, (uint8_t)a, (uint8_t)z };   // the little window to fill
      if (!send(win, 7)) { known = false; return false; }
      uint8_t m[101]; m[0] = 0x40;
      for (int x = a; x <= z;) {
        int k = z - x + 1; if (k > 100) k = 100;
        memcpy(m + 1, n + x, k);
        if (!send(m, k + 1)) { known = false; return false; }
        x += k; bytes += k;
      }
      memcpy(o + a, n + a, z - a + 1);
    }
    known = true;
    return true;
  }
};
