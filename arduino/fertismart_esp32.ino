/*
 *   FertiSmart - ESP32 Sensor Code
 *   fertismart_esp32.ino
 */

#include <WiFi.h>
#include <DHT.h>
#include "ThingSpeak.h"

//HERE IS WIFI DETAILS 

const char* WIFI_SSID     = "YOUR_WIFI_NAME";      
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";  

//  FILL THINGSPEAK DETAILS

unsigned long CHANNEL_ID = "YOUR_THINGSPEAK_CHANNEL_ID"; 
const char*   WRITE_KEY  = "YOUR_THINGSPEAK_WRITE_KEY";
// ── PIN DEFINITIONS ──
#define PIN_N      34    // Nitrogen potentiometer
#define PIN_P      35    // Phosphorus potentiometer
#define PIN_K      32    // Potassium potentiometer
#define PIN_MOIST  33    // Soil moisture sensor
#define PIN_DHT    4     // DHT11 data pin
#define DHT_TYPE   DHT11

// ── OBJECTS ──
DHT dht(PIN_DHT, DHT_TYPE);
WiFiClient client;
const unsigned long SEND_INTERVAL = 15000;
unsigned long lastSend = 0; // it means the time starts at 0

// ── SETUP ──
void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("╔═══════════════════════════╗");
  Serial.println("║   FertiSmart ESP32 v1.0   ║");
  Serial.println("╚═══════════════════════════╝");

  // Start DHT11
  dht.begin();
  Serial.println("✅ DHT11 ready");

  // Connect to WiFi
  Serial.print("📶 Connecting to WiFi: ");
  Serial.println(WIFI_SSID);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  int tries = 0;
  while (WiFi.status() != WL_CONNECTED && tries < 30) {
    delay(500);
    Serial.print(".");
    tries++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\n✅ WiFi Connected!");
    Serial.print("   IP: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\n❌ WiFi failed! Check name/password.");
  }

  // Init ThingSpeak
  ThingSpeak.begin(client);
  Serial.println("✅ ThingSpeak ready!");
  Serial.println("📡 Sending data every 15 seconds...\n");
}

// ── MAIN LOOP ──
void loop() {
  if (millis() - lastSend >= SEND_INTERVAL) {
    lastSend = millis();

    // ── READ NPK POTENTIOMETERS ──
    int N = map(analogRead(PIN_N), 0, 4095, 0, 200);//4095 is taken in 12 bits this is something that is already set by manufacturer
    int P = map(analogRead(PIN_P), 0, 4095, 0, 200);//200 the standard agronomic range for NPK in Indian soils.
    int K = map(analogRead(PIN_K), 0, 4095, 0, 200);

    // ── READ SOIL MOISTURE ──
    // Wet soil = low analog value, Dry = high analog value
    int rawMoist = analogRead(PIN_MOIST);
    int moisture = map(rawMoist, 4095, 0, 0, 100);
    moisture = constrain(moisture, 0, 100);

    // ── READ DHT11 ──
    float temperature = dht.readTemperature(); // Celsius
    float humidity    = dht.readHumidity();

    // Check if read failed
    if (isnan(temperature)) {
      Serial.println("⚠️ DHT11 read failed! Check wiring.");
      temperature = 0;
    }
    if (isnan(humidity)) humidity = 0;

    // ── PRINT TO SERIAL MONITOR ──
    Serial.println("──────────────────────────");
    Serial.printf("🌱 N  (Nitrogen):    %d kg/ha\n", N);
    Serial.printf("🌱 P  (Phosphorus):  %d kg/ha\n", P);
    Serial.printf("🌱 K  (Potassium):   %d kg/ha\n", K);
    Serial.printf("💧 Moisture:         %d%%\n",      moisture);
    Serial.printf("🌡️  Temperature:      %.1f°C\n",   temperature);
    Serial.printf("💨 Humidity:         %.1f%%\n",    humidity);

    // ── SEND TO THINGSPEAK ──
    ThingSpeak.setField(1, N);
    ThingSpeak.setField(2, P);
    ThingSpeak.setField(3, K);
    ThingSpeak.setField(4, moisture);
    ThingSpeak.setField(5, temperature);
    ThingSpeak.setField(6, humidity);

    int result = ThingSpeak.writeFields(CHANNEL_ID, WRITE_KEY);

    if (result == 200) {
      Serial.println(" Sent to ThingSpeak! Website updated.");
    } else {
      Serial.printf("ThingSpeak error code: %d\n", result);
    }
    Serial.println();
  }
}
