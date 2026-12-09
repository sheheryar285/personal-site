#!/bin/sh
# Compiles and runs the logic tests on your computer (no Arduino needed).
set -e
cd "$(dirname "$0")"
c++ -std=c++11 -Wall -Wextra -Werror -o /tmp/classroom_tests test_logic.cpp
/tmp/classroom_tests
