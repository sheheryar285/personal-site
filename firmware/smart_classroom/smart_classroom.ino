// Smart Classroom Energy Optimization System
// Arduino Uno sketch: counts occupants with two IR sensors, reads an LDR and an
// LM35 temperature sensor, and switches lights and a fan through a 2-channel relay.
// A 16x2 I2C LCD shows the student count and the system status.
//
// Reference implementation written from the project report's algorithm.
// Pin choices, sensor models and thresholds are assumptions: change them to
// match your wiring and calibrate the thresholds in the real classroom.
//
// Libraries: LiquidCrystal I2C (Frank de Brabander), install from the Library Manager.
//
// WARNING: the relays switch mains voltage. Wire the mains side only with a
// qualified adult, inside an enclosure, and never while it is plugged in.

#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include "classroom_logic.h"

// ---------- Pins ----------
const uint8_t PIN_IR_ENTRY = 2;   // IR obstacle sensor at the door, outside side
const uint8_t PIN_IR_EXIT = 3;    // IR obstacle sensor at the door, inside side
const uint8_t PIN_LDR = A0;       // LDR + 10k divider (brighter = higher reading)
const uint8_t PIN_LM35 = A1;      // LM35: 10 mV per degree C
const uint8_t PIN_RELAY_LIGHTS = 7;
const uint8_t PIN_RELAY_FAN = 8;

// Most IR obstacle modules pull their output LOW when something is in front.
const uint8_t IR_ACTIVE = LOW;
// Most cheap relay boards switch ON when their input is LOW.
const uint8_t RELAY_ON = LOW;
const uint8_t RELAY_OFF = HIGH;

// ---------- Timing ----------
const unsigned long IR_LOCKOUT_MS = 600;   // one person = one count
const unsigned long SENSOR_PERIOD_MS = 500;
const unsigned long LCD_PERIOD_MS = 500;

LiquidCrystal_I2C lcd(0x27, 16, 2);  // try 0x3F if the screen stays blank
classroom::State state;
classroom::Thresholds thresholds;

int lastLight = 0;
int16_t lastTempTenths = 0;

// Detects the moment a sensor becomes blocked, then ignores it briefly so a
// single person walking past is counted once.
struct IrTrigger {
  uint8_t pin;
  bool wasActive = false;
  unsigned long lastHit = 0;

  explicit IrTrigger(uint8_t p) : pin(p) {}

  bool fired(unsigned long now) {
    bool active = digitalRead(pin) == IR_ACTIVE;
    bool rising = active && !wasActive;
    wasActive = active;
    if (rising && now - lastHit >= IR_LOCKOUT_MS) {
      lastHit = now;
      return true;
    }
    return false;
  }
};

IrTrigger entrySensor(PIN_IR_ENTRY);
IrTrigger exitSensor(PIN_IR_EXIT);

int readLight() {
  long sum = 0;
  for (uint8_t i = 0; i < 8; i++) sum += analogRead(PIN_LDR);  // average out flicker
  return sum / 8;
}

int16_t readTempTenths() {
  long sum = 0;
  for (uint8_t i = 0; i < 8; i++) sum += analogRead(PIN_LM35);
  // millivolts = reading * 5000 / 1023 (5 V reference).
  // LM35 gives 10 mV per degree, so millivolts are exactly tenths of a degree.
  long millivolts = (sum / 8) * 5000L / 1023L;
  return (int16_t)millivolts;
}

void applyRelays() {
  digitalWrite(PIN_RELAY_LIGHTS, state.lights ? RELAY_ON : RELAY_OFF);
  digitalWrite(PIN_RELAY_FAN, state.fan ? RELAY_ON : RELAY_OFF);
}

void showStatus() {
  char line[17];
  lcd.setCursor(0, 0);
  snprintf(line, sizeof line, "Students: %-6u", (unsigned)state.count);
  lcd.print(line);
  lcd.setCursor(0, 1);
  if (state.count == 0) {
    snprintf(line, sizeof line, "EMPTY: ALL OFF  ");
  } else {
    snprintf(line, sizeof line, "L:%-3s F:%-3s %2dC ",
             state.lights ? "ON" : "OFF", state.fan ? "ON" : "OFF", lastTempTenths / 10);
  }
  lcd.print(line);
}

void setup() {
  pinMode(PIN_IR_ENTRY, INPUT);
  pinMode(PIN_IR_EXIT, INPUT);
  pinMode(PIN_RELAY_LIGHTS, OUTPUT);
  pinMode(PIN_RELAY_FAN, OUTPUT);
  applyRelays();  // start with everything off

  Serial.begin(9600);
  lcd.init();
  lcd.backlight();
  lcd.print("Smart Classroom");
  lcd.setCursor(0, 1);
  lcd.print("Starting...");
  delay(1200);
  lcd.clear();
}

void loop() {
  unsigned long now = millis();

  // 1. Occupancy: checked every loop so no one is missed.
  if (entrySensor.fired(now)) classroom::onEntry(state);
  if (exitSensor.fired(now)) classroom::onExit(state);

  // 2. Sensors and decision, twice a second.
  static unsigned long lastSensor = 0;
  if (now - lastSensor >= SENSOR_PERIOD_MS) {
    lastSensor = now;
    lastLight = readLight();
    lastTempTenths = readTempTenths();
    classroom::decide(state, lastLight, lastTempTenths, thresholds);
    applyRelays();

    Serial.print(F("count=")); Serial.print(state.count);
    Serial.print(F(" light=")); Serial.print(lastLight);
    Serial.print(F(" temp=")); Serial.print(lastTempTenths / 10.0, 1);
    Serial.print(F(" lights=")); Serial.print(state.lights ? F("ON") : F("OFF"));
    Serial.print(F(" fan=")); Serial.println(state.fan ? F("ON") : F("OFF"));
  }

  // 3. Display.
  static unsigned long lastLcd = 0;
  if (now - lastLcd >= LCD_PERIOD_MS) {
    lastLcd = now;
    showStatus();
  }
}
