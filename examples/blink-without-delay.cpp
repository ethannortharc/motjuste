const uint8_t BUTTON_PIN = 2;
const uint8_t LAMP_PIN = 9;
const uint8_t HORN_PIN = 10;

const unsigned long LAMP_INTERVAL = 1000;
const unsigned long HORN_LENGTH = 1400;

unsigned long lastFlip = 0;   // one timestamp per task, kept between passes
unsigned long hornStart = 0;
bool lampOn = false;
bool hornOn = false;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LAMP_PIN, OUTPUT);
  pinMode(HORN_PIN, OUTPUT);
}

void loop() {
  const unsigned long now = millis();

  if (now - lastFlip >= LAMP_INTERVAL) {  // due? subtracting stays correct when millis() wraps
    lastFlip = now;
    lampOn = !lampOn;
    digitalWrite(LAMP_PIN, lampOn ? HIGH : LOW);
  }

  if (!hornOn && digitalRead(BUTTON_PIN) == LOW) {  // reached on every pass, nothing blocks it
    hornStart = now;
    hornOn = true;
    digitalWrite(HORN_PIN, HIGH);
  }

  if (hornOn && now - hornStart >= HORN_LENGTH) {  // same check, its own timer
    hornOn = false;
    digitalWrite(HORN_PIN, LOW);
  }
}
