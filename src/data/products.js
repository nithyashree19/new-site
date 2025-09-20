/* export const products = [{ id: 'p1', name: 'Digital Multimeter', sku: 'DMM-100', price: 149.99, stock: 25, description: 'True RMS auto-ranging digital multimeter with backlit display.' }, { id: 'p2', name: 'Soldering Station', sku: 'SOL-200', price: 89.5, stock: 40, description: 'Adjustable temperature soldering station with fast heat-up.' }, { id: 'p3', name: 'Oscilloscope 100MHz', sku: 'OSC-7100', price: 499.0, stock: 8, description: '2-channel digital storage oscilloscope with 1GSa/s sampling.' }, { id: 'p4', name: 'Breadboard Kit', sku: 'BRD-350', price: 24.75, stock: 120, description: 'Full prototyping kit with power supply module and jumper wires.' }, { id: 'p5', name: 'Arduino Nano', sku: 'ARD-NANO', price: 18.0, stock: 90, description: 'ATmega328 based microcontroller board (clone) with USB-C.' }, { id: 'p6', name: 'Raspberry Pi 5 (8GB)', sku: 'RPI5-8', price: 109.0, stock: 15, description: 'Latest generation single-board computer, 8GB RAM.' }, { id: 'p7', name: 'Power Supply 30V/5A', sku: 'PSU-305', price: 159.99, stock: 12, description: 'Programmable bench DC power supply, fine & coarse control.' }, { id: 'p8', name: 'Logic Analyzer 24MHz', sku: 'LOG-24', price: 29.95, stock: 55, description: 'USB logic analyzer supporting multiple protocols.' }, ]; */
export const products = [
    // Test Equipment & Measurement
    { id: 'p1', name: 'Digital Multimeter', sku: 'DMM-100', price: 149.99, stock: 25, category: 'test-equipment', description: 'True RMS auto-ranging digital multimeter with backlit display.' },
    { id: 'p2', name: 'Oscilloscope 100MHz', sku: 'OSC-7100', price: 499.00, stock: 8, category: 'test-equipment', description: '2-channel digital storage oscilloscope with 1GSa/s sampling.' },
    { id: 'p3', name: 'Logic Analyzer 24MHz', sku: 'LOG-24', price: 29.95, stock: 55, category: 'test-equipment', description: 'USB logic analyzer supporting multiple protocols.' },
    { id: 'p4', name: 'Function Generator 25MHz', sku: 'FG-25M', price: 189.99, stock: 12, category: 'test-equipment', description: 'Dual-channel arbitrary waveform generator with DDS technology.' },
    { id: 'p5', name: 'LCR Meter Digital', sku: 'LCR-400', price: 79.99, stock: 18, category: 'test-equipment', description: 'High precision LCR meter for component testing.' },
    { id: 'p6', name: 'Signal Generator RF', sku: 'SG-1GHz', price: 299.99, stock: 6, category: 'test-equipment', description: 'RF signal generator up to 1GHz with modulation.' },

    // Soldering & Assembly Tools
    { id: 'p7', name: 'Soldering Station', sku: 'SOL-200', price: 89.50, stock: 40, category: 'soldering', description: 'Adjustable temperature soldering station with fast heat-up.' },
    { id: 'p8', name: 'Hot Air Rework Station', sku: 'HAR-850', price: 156.99, stock: 22, category: 'soldering', description: 'Digital hot air rework station for SMD components.' },
    { id: 'p9', name: 'Solder Wire 60/40', sku: 'SW-6040-1MM', price: 12.50, stock: 85, category: 'soldering', description: '1mm rosin core solder wire, 60% tin / 40% lead, 100g spool.' },
    { id: 'p10', name: 'Flux Paste No-Clean', sku: 'FP-NC-30G', price: 8.75, stock: 65, category: 'soldering', description: 'No-clean flux paste for electronic assembly, 30g syringe.' },
    { id: 'p11', name: 'Desoldering Pump', sku: 'DSP-AL', price: 15.99, stock: 45, category: 'soldering', description: 'Aluminum desoldering pump with Teflon tip.' },
    { id: 'p12', name: 'Soldering Iron Tips Set', sku: 'SIT-SET-10', price: 24.99, stock: 38, category: 'soldering', description: 'Set of 10 different soldering iron tips for various applications.' },

    // Microcontrollers & Development Boards
    { id: 'p13', name: 'Arduino Nano', sku: 'ARD-NANO', price: 18.00, stock: 90, category: 'microcontrollers', description: 'ATmega328 based microcontroller board (clone) with USB-C.' },
    { id: 'p14', name: 'Arduino Uno R3', sku: 'ARD-UNO-R3', price: 22.50, stock: 75, category: 'microcontrollers', description: 'ATmega328P microcontroller board with USB interface.' },
    { id: 'p15', name: 'ESP32 DevKit V1', sku: 'ESP32-DK-V1', price: 14.99, stock: 120, category: 'microcontrollers', description: 'WiFi + Bluetooth development board with dual-core processor.' },
    { id: 'p16', name: 'ESP8266 NodeMCU', sku: 'ESP8266-NMC', price: 9.99, stock: 98, category: 'microcontrollers', description: 'WiFi development board based on ESP8266 chip.' },
    { id: 'p17', name: 'STM32 Blue Pill', sku: 'STM32-BP', price: 12.75, stock: 42, category: 'microcontrollers', description: 'STM32F103C8T6 ARM Cortex-M3 development board.' },
    { id: 'p18', name: 'Teensy 4.0', sku: 'TEENSY-40', price: 24.95, stock: 28, category: 'microcontrollers', description: 'High-performance microcontroller board with ARM Cortex-M7.' },

    // Single Board Computers
    { id: 'p19', name: 'Raspberry Pi 5 (8GB)', sku: 'RPI5-8', price: 109.00, stock: 15, category: 'development-boards', description: 'Latest generation single-board computer, 8GB RAM.' },
    { id: 'p20', name: 'Raspberry Pi 4B (4GB)', sku: 'RPI4-4GB', price: 75.00, stock: 32, category: 'development-boards', description: 'Quad-core ARM Cortex-A72 single-board computer.' },
    { id: 'p21', name: 'Orange Pi 5', sku: 'OPI-5-4GB', price: 89.99, stock: 18, category: 'development-boards', description: 'RK3588S octa-core ARM development board with 4GB RAM.' },
    { id: 'p22', name: 'BeagleBone Black', sku: 'BBB-REV-C', price: 65.00, stock: 14, category: 'development-boards', description: 'ARM Cortex-A8 development board with Debian Linux.' },

    // Power Supplies & Regulation
    { id: 'p23', name: 'Power Supply 30V/5A', sku: 'PSU-305', price: 159.99, stock: 12, category: 'power-supplies', description: 'Programmable bench DC power supply, fine & coarse control.' },
    { id: 'p24', name: 'DC-DC Buck Converter', sku: 'DCDC-BUCK-5A', price: 8.50, stock: 88, category: 'power-supplies', description: 'Adjustable step-down converter module, 4-35V to 1.25-25V, 5A.' },
    { id: 'p25', name: 'AC-DC Adapter 12V 3A', sku: 'ACDC-12V-3A', price: 18.99, stock: 45, category: 'power-supplies', description: 'Switching power adapter 100-240V AC to 12V DC 3A.' },
    { id: 'p26', name: 'Linear Voltage Regulator 5V', sku: 'LM7805-TO220', price: 1.25, stock: 200, category: 'power-supplies', description: 'LM7805 5V 1A linear voltage regulator IC, TO-220 package.' },
    { id: 'p27', name: 'Battery Charger Module', sku: 'TP4056-USB-C', price: 4.50, stock: 155, category: 'power-supplies', description: 'Li-ion battery charger module with USB-C input and protection.' },

    // Components & Passives
    { id: 'p28', name: 'Breadboard Kit', sku: 'BRD-350', price: 24.75, stock: 120, category: 'components', description: 'Full prototyping kit with power supply module and jumper wires.' },
    { id: 'p29', name: 'Resistor Kit 1/4W', sku: 'RES-KIT-1000', price: 19.99, stock: 65, category: 'components', description: '1000 piece resistor assortment kit, 1/4W carbon film.' },
    { id: 'p30', name: 'Capacitor Kit Ceramic', sku: 'CAP-CER-KIT', price: 16.50, stock: 48, category: 'components', description: 'Ceramic capacitor assortment kit, 50V rated, 500 pieces.' },
    { id: 'p31', name: 'LED Assortment Kit', sku: 'LED-KIT-5MM', price: 12.99, stock: 72, category: 'components', description: '5mm LED assortment kit, various colors, 200 pieces.' },
    { id: 'p32', name: 'Transistor Kit NPN/PNP', sku: 'BJT-KIT-200', price: 22.50, stock: 35, category: 'components', description: 'Bipolar junction transistor kit, common types, 200 pieces.' },
    { id: 'p33', name: 'IC Socket Kit DIP', sku: 'IC-SOCK-KIT', price: 14.75, stock: 58, category: 'components', description: 'DIP IC socket assortment, 8-40 pins, 100 pieces total.' },

    // Sensors & Modules
    { id: 'p34', name: 'Temperature Sensor DS18B20', sku: 'DS18B20-TO92', price: 3.25, stock: 145, category: 'sensors', description: 'Digital temperature sensor, 1-wire interface, TO-92 package.' },
    { id: 'p35', name: 'Ultrasonic Sensor HC-SR04', sku: 'HC-SR04', price: 5.50, stock: 98, category: 'sensors', description: 'Ultrasonic distance sensor module, 2cm-4m range.' },
    { id: 'p36', name: 'PIR Motion Sensor', sku: 'PIR-HC-SR501', price: 4.75, stock: 76, category: 'sensors', description: 'Passive infrared motion detector module with adjustable sensitivity.' },
    { id: 'p37', name: 'Accelerometer MPU6050', sku: 'MPU6050-GY521', price: 7.99, stock: 52, category: 'sensors', description: '6-axis accelerometer and gyroscope module with I2C interface.' },
    { id: 'p38', name: 'GPS Module NEO-8M', sku: 'NEO8M-GPS', price: 18.50, stock: 24, category: 'sensors', description: 'GPS receiver module with ceramic antenna and UART interface.' },

    // Displays & Indicators
    { id: 'p39', name: 'OLED Display 0.96"', sku: 'OLED-096-I2C', price: 8.99, stock: 85, category: 'displays', description: '128x64 OLED display module with I2C interface, white on black.' },
    { id: 'p40', name: 'LCD Display 16x2', sku: 'LCD-1602-HD44780', price: 6.50, stock: 64, category: 'displays', description: '16x2 character LCD display with HD44780 controller.' },
    { id: 'p41', name: 'TFT Display 3.5"', sku: 'TFT-35-320x480', price: 24.99, stock: 18, category: 'displays', description: '3.5 inch TFT LCD display, 320x480 resolution with touch panel.' },
    { id: 'p42', name: '7-Segment Display 4-Digit', sku: '7SEG-4DIG-CC', price: 4.25, stock: 92, category: 'displays', description: '4-digit 7-segment LED display, common cathode, 0.56 inch.' },

    // Connectors & Cables
    { id: 'p43', name: 'Jumper Wire Kit M-M/M-F/F-F', sku: 'JW-KIT-120', price: 9.99, stock: 108, category: 'connectors', description: 'Breadboard jumper wire kit, 40 pieces each type, 20cm length.' },
    { id: 'p44', name: 'USB Cable A to Micro-B', sku: 'USB-A-MICROB-1M', price: 3.50, stock: 125, category: 'connectors', description: 'USB 2.0 cable Type-A to Micro-B, 1 meter length.' },
    { id: 'p45', name: 'Header Pin Kit', sku: 'PIN-HEAD-KIT', price: 12.75, stock: 78, category: 'connectors', description: 'Male/female header pin assortment kit for PCB connections.' },
    { id: 'p46', name: 'Screw Terminal Blocks', sku: 'TERM-BLOCK-2P', price: 1.85, stock: 156, category: 'connectors', description: '2-position screw terminal blocks, 5mm pitch, pack of 10.' },

    // Motors & Actuators
    { id: 'p47', name: 'Servo Motor SG90', sku: 'SERVO-SG90', price: 5.99, stock: 68, category: 'motors', description: 'Micro servo motor 9g, 180-degree rotation, PWM control.' },
    { id: 'p48', name: 'Stepper Motor 28BYJ-48', sku: 'STEP-28BYJ48', price: 8.75, stock: 42, category: 'motors', description: '5V stepper motor with ULN2003 driver board included.' },
    { id: 'p49', name: 'DC Gear Motor 12V', sku: 'DC-GEAR-12V-100RPM', price: 15.50, stock: 28, category: 'motors', description: '12V DC geared motor, 100 RPM, with mounting bracket.' },
    { id: 'p50', name: 'Vibration Motor 3V', sku: 'VIB-3V-10MM', price: 2.25, stock: 95, category: 'motors', description: 'Mini vibration motor 3V, 10mm diameter for haptic feedback.' }
];