// Host-side tests for classroom_logic.h. Run:  ./firmware/test/run.sh
#include <cstdio>
#include "../smart_classroom/classroom_logic.h"

using namespace classroom;
static int failures = 0;
#define CHECK(cond) do { if (!(cond)) { std::printf("FAIL line %d: %s\n", __LINE__, #cond); failures++; } } while (0)

int main() {
  Thresholds t;

  // Count never goes below zero
  State s;
  onExit(s);
  CHECK(s.count == 0);
  onEntry(s); onEntry(s); onExit(s);
  CHECK(s.count == 1);

  // Empty room: everything off, even dark and hot
  State e;
  decide(e, 0, 400, t);
  CHECK(!e.lights && !e.fan);

  // Occupied, dark and hot: both on
  State o; onEntry(o);
  decide(o, 100, 300, t);
  CHECK(o.lights && o.fan);

  // Bright and cool: both off
  decide(o, 900, 200, t);
  CHECK(!o.lights && !o.fan);

  // Hysteresis: in-between readings keep the previous state
  decide(o, 100, 300, t);            // on
  decide(o, 440, 270, t);            // between thresholds
  CHECK(o.lights && o.fan);
  decide(o, 900, 200, t);            // off
  decide(o, 440, 270, t);            // between thresholds
  CHECK(!o.lights && !o.fan);

  // Last student leaves: everything switches off
  decide(o, 100, 300, t);
  onExit(o);
  decide(o, 100, 300, t);
  CHECK(o.count == 0 && !o.lights && !o.fan);

  // Counter saturates instead of wrapping
  State big; big.count = 0xFFFF; onEntry(big);
  CHECK(big.count == 0xFFFF);

  std::printf(failures ? "%d test(s) failed\n" : "All logic tests passed\n", failures);
  return failures ? 1 : 0;
}
