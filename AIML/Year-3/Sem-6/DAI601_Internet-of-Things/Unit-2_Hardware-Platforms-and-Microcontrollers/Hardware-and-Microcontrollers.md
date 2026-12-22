# Hardware Platforms and Microcontrollers

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DAI601` — Internet of Things
> - **Unit:** Unit 2 — Hardware Platforms and Microcontrollers
> - **Topic:** Arduino/ESP32/Raspberry Pi, GPIO/ADC/PWM, UART/SPI/I2C, sensors/actuators
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

IoT nodes choose hardware platforms based on compute demand, power budget, and wireless integration:

| Platform | Class | CPU / RAM | Wireless | OS | Ideal Role |
| --- | --- | --- | --- | --- | --- |
| Arduino Uno | 8-bit MCU | 16 MHz / 2 KB | None (external) | Bare-metal | Simple real-time control, learning |
| ESP32 | 32-bit MCU | Dual 240 MHz / 520 KB | Wi-Fi + BLE | FreeRTOS / bare-metal | Battery-friendly connected nodes |
| Raspberry Pi | SoC SBC | Quad GHz / 1–8 GB | Wi-Fi + BLE + Eth | Full Linux | Local gateways, vision, Tiny/Edge ML |

**Core I/O Interfaces:** **GPIO** reads/drives binary logic levels (with pull-up/pull-down resistors preventing floating inputs). **ADC** (Analog-to-Digital Converter) quantizes continuous sensor voltages into discrete integers. **PWM** (Pulse-Width Modulation) rapidly toggles a digital pin so its average voltage controls LED dimming, servo angles, or DC motor speed.

**Serial Peripheral Buses:**

| Bus | Wires | Topology | Clock | Speed & Notes |
| --- | --- | --- | --- | --- |
| **UART** | TX, RX (+GND) | Point-to-point | Async (shared baud) | Simple; GPS/debug consoles |
| **SPI** | MOSI, MISO, SCLK, CS | Full-duplex, 1 CS/slave | Sync (controller) | High speed (MHz); displays, SD cards |
| **I2C** | SDA, SCL | Half-duplex, multi-drop | Sync (open-drain) | 7/10-bit addr; needs pull-up resistors |

```mermaid
flowchart LR
    MCU["ESP32 Controller"] -->|"I2C (SDA/SCL + Pull-ups)"| S1["Temp/Humidity Sensor"]
    MCU -->|"SPI (MOSI/MISO/SCLK/CS)"| D1["OLED / SD Card"]
    MCU -->|"PWM Pin"| M1["Motor Driver / Actuator"]
    S2["Analog Soil Probe"] -->|"Voltage"| ADC["12-bit ADC Pin"] --> MCU
```

**Sensors vs. Actuators:** Sensors transduce physical state into electrical signals (analog thermistors, digital IMU chips, ultrasonic rangefinders). Actuators convert electrical commands into motion, heat, or switching (solenoid valves, stepper motors, opto-isolated relays). High-current inductive loads require MOSFET drivers and flyback diodes—never drive them directly from MCU pins.

## 2. Standard Formulas, Architectures & Code

- **ADC Resolution & Quantization:** For an $n$-bit ADC over reference voltage $V_{\text{ref}}$, step size (LSB) and digital code $D$ for input $V_{\text{in}}$ are:
  $$\Delta V = \frac{V_{\text{ref}}}{2^n}, \qquad D = \left\lfloor \frac{V_{\text{in}}}{V_{\text{ref}}}(2^n - 1) \right\rfloor$$
- **PWM Average Voltage & Duty Cycle:** $V_{\text{avg}} = d \cdot V_{\text{high}}$, where $d = \frac{t_{\text{on}}}{T_{\text{period}}}$.

**Original MicroPython ESP32 ADC + PWM Control Snippet:**

```python
from machine import Pin, ADC, PWM
import time

sensor = ADC(Pin(34))
sensor.atten(ADC.ATTN_11DB)  # ~0-3.3 V range (12-bit: 0..4095)
fan = PWM(Pin(25), freq=5000)

while True:
    raw = sensor.read()
    duty = int((raw / 4095) * 1023)  # Proportional fan speed
    fan.duty(duty)
    time.sleep(0.5)
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (ADC Quantization):** A 12-bit ESP32 ADC uses $V_{\text{ref}} = 3.3\text{ V}$. Calculate step voltage and the expected code for $V_{\text{in}} = 1.65\text{ V}$.
*Solution:* Levels $= 2^{12} = 4096$. Step size $\Delta V = 3.3 / 4096 \approx 0.806\text{ mV}$. For $1.65\text{ V}$, $D = \lfloor (1.65 / 3.3) \times 4095 \rfloor = 2047$.

**Solved Example 2 (I2C Address Conflict):** You wire two identical BMP280 sensors onto the same I2C bus, both fixed at address `0x76`. Why do readings fail, and how do you fix it?
*Solution:* Both devices respond simultaneously on `SDA`, corrupting ACK/data frames. Toggle the `SDO` pin on one sensor to move it to `0x77`, or use an I2C multiplexer (e.g., TCA9548A).

**Practice Questions:**
1. Justify choosing an ESP32 over a Raspberry Pi for a solar-powered rain gauge deployed 500 m from mains power.
2. Why does I2C require external pull-up resistors on `SDA` and `SCL`, whereas SPI uses push-pull drivers?
3. Compare UART, SPI, and I2C wiring cost when connecting 6 peripherals to one controller.
4. Explain why a DC relay coil connected directly to a microcontroller GPIO pin risks destroying the chip.

## 4. Quick Revision Summary

- **Platform tiers:** Arduino (simple real-time), ESP32 (low-power Wi-Fi/BLE), Raspberry Pi (Linux/high compute).
- **Bus trio:** UART (2-wire async), SPI (4+ wires fast full-duplex), I2C (2-wire addressed multi-drop).
- **ADC/PWM:** ADC converts voltage -> bits; PWM mimics analog power via duty cycle.
- **Pitfall 1:** Mixing 5 V sensor outputs into 3.3 V ESP32/Pi GPIOs without level shifters damages silicon.
- **Pitfall 2:** Leaving digital input pins floating causes erratic random toggling from ambient EMI.

## 5. References & Further Reading

- NPTEL IoT Hardware & Embedded Systems: https://nptel.ac.in
- MIT OpenCourseWare Digital Systems & Microcontrollers: https://ocw.mit.edu
- Python Documentation (for MicroPython/CPython syntax): https://docs.python.org
- NIST Embedded Device Hardware Guidelines: https://www.nist.gov
