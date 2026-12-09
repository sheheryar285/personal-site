// classroom_logic.h
// Smart Classroom Energy Optimization System: decision logic.
//
// Pure C++ with no Arduino calls, so it can be unit-tested on a computer
// (see firmware/test/test_logic.cpp) and reused unchanged on the board.
//
// Algorithm (from the project report):
//   1. Entry sensor triggered -> count + 1.
//   2. Exit sensor triggered  -> count - 1, never below zero.
//   3. If count > 0: lights follow the light level, fan follows the temperature.
//   4. If count = 0: everything off.
//
// Hysteresis is added on both thresholds so a reading hovering right at the
// threshold doesn't make the relays click on and off repeatedly.

#ifndef CLASSROOM_LOGIC_H
#define CLASSROOM_LOGIC_H

#include <stdint.h>

namespace classroom {

struct Thresholds {
  // LDR reading on the Arduino's 0-1023 scale (higher = brighter with the
  // divider used in the sketch). Calibrate both values in the real room.
  int darkBelow = 400;        // lights may turn ON below this
  int brightAbove = 480;      // lights turn OFF above this
  // Temperature in tenths of a degree C, to avoid floating point.
  int16_t fanOnAt = 280;      // 28.0 C: fan ON at or above
  int16_t fanOffBelow = 260;  // 26.0 C: fan OFF below
};

struct State {
  uint16_t count = 0;
  bool lights = false;
  bool fan = false;
};

// Occupancy counter. Never goes negative and never wraps past its maximum.
inline void onEntry(State &s) {
  if (s.count < 0xFFFF) s.count++;
}
inline void onExit(State &s) {
  if (s.count > 0) s.count--;
}

// Decide relay states from the current inputs. Previous states are used
// for hysteresis, so call this every loop with the same State.
inline void decide(State &s, int light, int16_t tempTenths, const Thresholds &t = Thresholds()) {
  if (s.count == 0) {  // empty room: all appliances off
    s.lights = false;
    s.fan = false;
    return;
  }
  // Lights: ON when dark, OFF when bright, unchanged in between.
  if (light < t.darkBelow) s.lights = true;
  else if (light > t.brightAbove) s.lights = false;

  // Fan: ON when warm, OFF when cool, unchanged in between.
  if (tempTenths >= t.fanOnAt) s.fan = true;
  else if (tempTenths < t.fanOffBelow) s.fan = false;
}

}  // namespace classroom

#endif
