export type Language = "cpp" | "python";

export function generateCode(language: Language): string {
  if (language === "cpp") {
    return `#include <DroneController.h>
#include <SensorManager.h>

DroneController drone;
SensorManager sensors;

const int LED_PIN = 13;
const float TAKEOFF_ALTITUDE = 1.0; // meters

void setup() {
  Serial.begin(115200);
  drone.begin();
  sensors.begin();

  pinMode(LED_PIN, OUTPUT);
  Serial.println("Drone system initialized.");
}

void loop() {
  sensors.update();
  float currentAltitude = sensors.getAltitude();

  if (currentAltitude < TAKEOFF_ALTITUDE - 0.1) {
    drone.takeOff(TAKEOFF_ALTITUDE);
    digitalWrite(LED_PIN, HIGH);
  } else if (
    currentAltitude >= TAKEOFF_ALTITUDE - 0.1 &&
    currentAltitude <= TAKEOFF_ALTITUDE + 0.1
  ) {
    drone.hover();
    digitalWrite(LED_PIN, LOW);
    Serial.println("Hovering at target altitude.");
  }
}`;
  }

  return `# Drone control script (Python)

from drone_controller import DroneController
from sensor_manager import SensorManager
import time

drone = DroneController()
sensors = SensorManager()

TAKEOFF_ALTITUDE = 1.0  # meters

drone.initialize()
sensors.initialize()

print("Drone system initialized")

while True:
    sensors.update()
    altitude = sensors.get_altitude()

    if altitude < TAKEOFF_ALTITUDE - 0.1:
        drone.takeoff(TAKEOFF_ALTITUDE)
    else:
        drone.hover()

    time.sleep(0.1)
`;
}
