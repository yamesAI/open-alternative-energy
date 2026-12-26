// SPDX-License-Identifier: MIT
// Master Alibaba + LCSC Sourcing Database & Bulk Build / Dropship Cost Engine
// for all 11 OpenSourceAlternativeEnergy SKUs.
// Zero lithium batteries shipped across all SKUs (UN3480/UN3481 exempt).

import { SHOP_CATALOG, type ShopSku } from './shopCatalog.ts';

export type SourcingRisk = 'genuine_only' | 'alibaba_verified' | 'print_mechanical';
export type FulfillmentMode = 'shenzhen_3pl_dropship' | 'bulk_sea_us3pl' | 'bulk_air_ddp' | 'bulk_sea_ddp';

export interface AlibabaPart {
  partId: string;
  name: string;
  chineseSpec: string;
  usedInSkus: string[];
  risk: SourcingRisk;
  recommendedChannel: string;
  verifiedPartRef: string;
  alibabaSearchQuery: string;
  alibabaSearchUrl: string;
  priceQty25Usd: number;
  priceQty100Usd: number;
  priceQty500Usd: number;
  priceQty1000Usd: number;
  weightGrams: number;
  hsCode: string;
  qcCheckNote: string;
}

function alibabaUrl(query: string): string {
  return `https://www.alibaba.com/trade/search?SearchText=${encodeURIComponent(query)}`;
}

export const ALIBABA_MASTER_BOM: readonly AlibabaPart[] = [
  {
    partId: 'MCU-ESP32-DEV',
    name: 'ESP32-WROOM-32E-N4 DevKitC USB-C (Pre-Certified RF)',
    chineseSpec: '原装乐鑫 ESP32-WROOM-32E-N4 4MB Type-C 开发板 (带FCC/CE认证)',
    usedInSkus: ['OSAE-BRAIN-01', 'OSAE-AGRO-M1', 'OSAE-AGRO-M2', 'OSAE-AGRO-M3', 'OSAE-AGRO-M4', 'OSAE-AGRO-M5', 'OSAE-BIOHUB-03', 'OSAE-WATER-05', 'OSAE-COOP-6IN1'],
    risk: 'genuine_only',
    recommendedChannel: 'LCSC (C701341 module) or Espressif-Authorized Alibaba Verified Supplier',
    verifiedPartRef: 'LCSC C701341 (ESP32-WROOM-32E-N4)',
    alibabaSearchQuery: 'ESP32-WROOM-32E DevKitC USB-C original Espressif FCC CE',
    alibabaSearchUrl: alibabaUrl('ESP32-WROOM-32E DevKitC USB-C original Espressif FCC CE'),
    priceQty25Usd: 3.9,
    priceQty100Usd: 3.25,
    priceQty500Usd: 2.75,
    priceQty1000Usd: 2.4,
    weightGrams: 18,
    hsCode: '8543.70.98',
    qcCheckNote: 'Reject <$2.20 unknown sellers (recycled chips). Verify Espressif laser shield mark & CP2102/CH340 USB boot.',
  },
  {
    partId: 'MCU-PICO2',
    name: 'Raspberry Pi Pico 2 (RP2350) Board',
    chineseSpec: '树莓派 Pico 2 RP2350 原装开发板',
    usedInSkus: ['OSAE-BRAIN-01', 'OSAE-COOP-6IN1'],
    risk: 'genuine_only',
    recommendedChannel: 'Authorized Raspberry Pi Distributor (Seeed / Cytron / DigiKey / Elecrow)',
    verifiedPartRef: 'SC1631 (Raspberry Pi Pico 2)',
    alibabaSearchQuery: 'Raspberry Pi Pico 2 RP2350 original board',
    alibabaSearchUrl: alibabaUrl('Raspberry Pi Pico 2 RP2350 original board'),
    priceQty25Usd: 5.2,
    priceQty100Usd: 4.85,
    priceQty500Usd: 4.5,
    priceQty1000Usd: 4.25,
    weightGrams: 12,
    hsCode: '8543.70.98',
    qcCheckNote: 'Confirm BOOTSEL drag-and-drop UF2 mount on USB plug-in.',
  },
  {
    partId: 'MCU-ESP32S3-CAM',
    name: 'ESP32-S3-WROOM-1-N16R8 + OV2640 Camera Board (8MB PSRAM)',
    chineseSpec: 'ESP32-S3-N16R8 8MB PSRAM OV2640 摄像头开发板 Type-C',
    usedInSkus: ['OSAE-AGRO-M6', 'OSAE-COOP-6IN1'],
    risk: 'genuine_only',
    recommendedChannel: 'LCSC (C2913202) / AI-Thinker / Verified Shenzhen ESP32 Factory',
    verifiedPartRef: 'LCSC C2913202 (ESP32-S3-WROOM-1-N16R8)',
    alibabaSearchQuery: 'ESP32-S3-CAM N16R8 8MB PSRAM OV2640 USB-C',
    alibabaSearchUrl: alibabaUrl('ESP32-S3-CAM N16R8 8MB PSRAM OV2640 USB-C'),
    priceQty25Usd: 8.8,
    priceQty100Usd: 7.4,
    priceQty500Usd: 6.3,
    priceQty1000Usd: 5.6,
    weightGrams: 28,
    hsCode: '8525.89.30',
    qcCheckNote: 'Verify 8MB Octal PSRAM init + crisp macro focus on 10 cm sticky-card grid.',
  },
  {
    partId: 'SENS-SCD41',
    name: 'Sensirion SCD41 Photoacoustic NDIR CO2 Sensor Breakout (Genuine)',
    chineseSpec: '瑞士盛思锐原装 SCD41-D-R2 二氧化碳传感器模块 I2C (拒绝假货)',
    usedInSkus: ['OSAE-AGRO-M4', 'OSAE-COOP-6IN1'],
    risk: 'genuine_only',
    recommendedChannel: 'LCSC (C3659294) / DigiKey (1649-SCD41-D-R2TR-ND) / Seeed Grove 101020952 ONLY',
    verifiedPartRef: 'LCSC C3659294 / DigiKey 1649-SCD41-D-R2TR-ND',
    alibabaSearchQuery: 'Sensirion SCD41-D-R2 original CO2 sensor I2C module',
    alibabaSearchUrl: alibabaUrl('Sensirion SCD41-D-R2 original CO2 sensor I2C module'),
    priceQty25Usd: 26.5,
    priceQty100Usd: 23.0,
    priceQty500Usd: 19.8,
    priceQty1000Usd: 17.5,
    weightGrams: 15,
    hsCode: '9027.10.20',
    qcCheckNote: 'CRITICAL ANTI-COUNTERFEIT: Require Sensirion reel lot # & test 400–450 ppm outdoor baseline + breath spike >1500 ppm.',
  },
  {
    partId: 'SENS-SHT40-IP67',
    name: 'IP67 Sintered-PTFE Waterproof SHT40 Temp/Humidity Probe (1 m Cable)',
    chineseSpec: '原装 SHT40-AD1B-R2 防水防尘 PE/PTFE 烧结护套 温湿度探头 I2C 1米线',
    usedInSkus: ['OSAE-AGRO-M1', 'OSAE-AGRO-M2', 'OSAE-BIOHUB-03', 'OSAE-COOP-6IN1'],
    risk: 'genuine_only',
    recommendedChannel: 'LCSC C2909890 chip + Verified Guangdong Probe Factory (Senstech / Renke)',
    verifiedPartRef: 'LCSC C2909890 (Sensirion SHT40-AD1B-R2)',
    alibabaSearchQuery: 'SHT40 waterproof probe IP67 sintered PTFE I2C 1m cable',
    alibabaSearchUrl: alibabaUrl('SHT40 waterproof probe IP67 sintered PTFE I2C 1m cable'),
    priceQty25Usd: 6.2,
    priceQty100Usd: 4.9,
    priceQty500Usd: 3.9,
    priceQty1000Usd: 3.3,
    weightGrams: 42,
    hsCode: '9025.80.10',
    qcCheckNote: 'Verify genuine SHT40 I2C serial # at 0x44 and ±0.3°C agreement across ambient batch.',
  },
  {
    partId: 'SENS-BME280',
    name: 'Bosch BME280 Barometric Pressure + Temp Module (3.3 V I2C)',
    chineseSpec: '博世原装 BME280 (非BMP280) 气压温湿度模块 3.3V I2C',
    usedInSkus: ['OSAE-AGRO-M4', 'OSAE-COOP-6IN1'],
    risk: 'genuine_only',
    recommendedChannel: 'LCSC / Verified Shenzhen IC Supplier (verify chip ID 0x60, NOT BMP280 0x58!)',
    verifiedPartRef: 'Bosch BME280 (Chip ID 0x60)',
    alibabaSearchQuery: 'BME280 3.3V I2C barometric pressure humidity sensor genuine',
    alibabaSearchUrl: alibabaUrl('BME280 3.3V I2C barometric pressure humidity sensor genuine'),
    priceQty25Usd: 2.9,
    priceQty100Usd: 2.35,
    priceQty500Usd: 1.85,
    priceQty1000Usd: 1.55,
    weightGrams: 6,
    hsCode: '9025.80.10',
    qcCheckNote: 'Automated QC script MUST read register 0xD0 == 0x60 (rejects swapped BMP280 clones immediately).',
  },
  {
    partId: 'SENS-KTYPE-MAX6675',
    name: '1 m Stainless-Braided K-Type Thermocouple (800 °C) + MAX6675 SPI Board',
    chineseSpec: 'MAX6675 模块 + 1米不锈钢编织高温 K型热电偶 800度 M6螺纹',
    usedInSkus: ['OSAE-AGRO-M3', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Trade Assurance Verified Sensor Manufacturer',
    verifiedPartRef: 'MAX6675 + K-Type 800C SS304 Probe',
    alibabaSearchQuery: 'MAX6675 K-type thermocouple 800C stainless steel probe 1m',
    alibabaSearchUrl: alibabaUrl('MAX6675 K-type thermocouple 800C stainless steel probe 1m'),
    priceQty25Usd: 3.6,
    priceQty100Usd: 2.8,
    priceQty500Usd: 2.2,
    priceQty1000Usd: 1.85,
    weightGrams: 68,
    hsCode: '9025.80.10',
    qcCheckNote: 'Verify room-temp reading ±2°C and open-circuit thermocouple fault bit (D2).',
  },
  {
    partId: 'SENS-DS18B20-WP',
    name: 'Waterproof SS304 DS18B20 Probe (2 m Cable) + 4.7 kΩ Pull-Up',
    chineseSpec: '防水不锈钢 DS18B20 温度探头 2米线 (原装芯片/准确测温)',
    usedInSkus: ['OSAE-AGRO-M3', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Probe Factory (require ±0.5°C calibrated batch)',
    verifiedPartRef: 'DS18B20 SS304 6x50mm 2m',
    alibabaSearchQuery: 'DS18B20 waterproof stainless steel temperature probe 2m cable',
    alibabaSearchUrl: alibabaUrl('DS18B20 waterproof stainless steel temperature probe 2m cable'),
    priceQty25Usd: 1.75,
    priceQty100Usd: 1.35,
    priceQty500Usd: 1.05,
    priceQty1000Usd: 0.85,
    weightGrams: 46,
    hsCode: '9025.80.10',
    qcCheckNote: 'Spot-check 1-Wire ROM CRC & boiling-water/ice-bath 2-point verification on 5% sample.',
  },
  {
    partId: 'SENS-JSN-SR04T',
    name: 'IP67 Waterproof JSN-SR04T Ultrasonic Trough Level Sensor (2.5 m)',
    chineseSpec: 'JSN-SR04T-V3.0 防水超声波测距模块 2.5米探头 3.3V-5V',
    usedInSkus: ['OSAE-AGRO-M5', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Module Supplier (specify JSN-SR04T V3.0 3.3V-safe)',
    verifiedPartRef: 'JSN-SR04T V3.0 IP67',
    alibabaSearchQuery: 'JSN-SR04T V3.0 waterproof ultrasonic distance sensor 3.3V 5V',
    alibabaSearchUrl: alibabaUrl('JSN-SR04T V3.0 waterproof ultrasonic distance sensor 3.3V 5V'),
    priceQty25Usd: 4.5,
    priceQty100Usd: 3.6,
    priceQty500Usd: 2.9,
    priceQty1000Usd: 2.45,
    weightGrams: 58,
    hsCode: '9031.80.80',
    qcCheckNote: 'Test 50 cm fixed wall target (±1 cm) and confirm V3.0 3.3 V logic compatibility.',
  },
  {
    partId: 'RF-SX1262-LORA',
    name: 'SX1262 LoRa 868/915 MHz Transceiver Module + 3 dBi SMA Antenna',
    chineseSpec: 'SX1262 LoRa 868MHz 915MHz 无线模块 + SMA胶棒天线',
    usedInSkus: ['OSAE-AGRO-M5', 'OSAE-COOP-6IN1'],
    risk: 'genuine_only',
    recommendedChannel: 'EBYTE (E22-900M22S) / RAK / Heltec Verified Alibaba Official Store',
    verifiedPartRef: 'EBYTE E22-900M22S / SX1262',
    alibabaSearchQuery: 'EBYTE SX1262 868MHz 915MHz LoRa module SMA antenna',
    alibabaSearchUrl: alibabaUrl('EBYTE SX1262 868MHz 915MHz LoRa module SMA antenna'),
    priceQty25Usd: 6.4,
    priceQty100Usd: 5.3,
    priceQty500Usd: 4.4,
    priceQty1000Usd: 3.85,
    weightGrams: 35,
    hsCode: '8517.62.00',
    qcCheckNote: 'Always screw antenna on before RF power test; verify SPI chip ID & 100 m RSSI link.',
  },
  {
    partId: 'SENS-BH1750-LEAF',
    name: 'BH1750 I2C Daylight Lux Sensor + Gold-Plated Leaf-Wetness Pad',
    chineseSpec: 'BH1750 GY-302 光照传感器 + 沉金叶面湿度雨滴检测板',
    usedInSkus: ['OSAE-AGRO-M2', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Shenzhen Sensor Module Wholesaler',
    verifiedPartRef: 'GY-302 BH1750 + ENIG Leaf Pad',
    alibabaSearchQuery: 'BH1750 GY-302 light sensor module gold plated rain leaf wetness',
    alibabaSearchUrl: alibabaUrl('BH1750 GY-302 light sensor module gold plated rain leaf wetness'),
    priceQty25Usd: 2.3,
    priceQty100Usd: 1.8,
    priceQty500Usd: 1.4,
    priceQty1000Usd: 1.15,
    weightGrams: 18,
    hsCode: '9027.50.40',
    qcCheckNote: 'Require ENIG gold plating on leaf-wetness pad (prevents 2-week outdoor corrosion).',
  },
  {
    partId: 'SENS-SOIL-CAP-WP',
    name: 'Waterproof Epoxy-Sealed Capacitive Soil Moisture Probe (2× per BioHub)',
    chineseSpec: '防腐蚀 电容式土壤湿度传感器 3.3V 环氧树脂防水封胶 1米线',
    usedInSkus: ['OSAE-BIOHUB-03'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Soil Sensor Factory (require 3.3 V TLC555 / epoxy edge seal)',
    verifiedPartRef: 'Capacitive Soil v2.0 3.3V Waterproof',
    alibabaSearchQuery: 'capacitive soil moisture sensor waterproof 3.3V epoxy sealed cable',
    alibabaSearchUrl: alibabaUrl('capacitive soil moisture sensor waterproof 3.3V epoxy sealed cable'),
    priceQty25Usd: 2.4,
    priceQty100Usd: 1.85,
    priceQty500Usd: 1.45,
    priceQty1000Usd: 1.2,
    weightGrams: 38,
    hsCode: '9027.89.45',
    qcCheckNote: 'Verify 3.3 V output swing (dry ~2.6 V, wet ~1.1 V) — reject 5 V-only NE555 clones.',
  },
  {
    partId: 'SENS-INMP441-MEMS',
    name: 'INMP441 I2S Digital MEMS Biodiversity Microphone Module',
    chineseSpec: 'INMP441 全向 I2S 数字 MEMS 麦克风模块 3.3V',
    usedInSkus: ['OSAE-BIOHUB-03'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Shenzhen Audio Module Supplier',
    verifiedPartRef: 'INMP441 I2S MEMS',
    alibabaSearchQuery: 'INMP441 I2S omnidirectional MEMS microphone module 3.3V',
    alibabaSearchUrl: alibabaUrl('INMP441 I2S omnidirectional MEMS microphone module 3.3V'),
    priceQty25Usd: 1.9,
    priceQty100Usd: 1.45,
    priceQty500Usd: 1.15,
    priceQty1000Usd: 0.95,
    weightGrams: 5,
    hsCode: '8518.10.80',
    qcCheckNote: 'Verify clean 1 kHz tone capture over I2S with low noise floor.',
  },
  {
    partId: 'SENS-INA219-HALL',
    name: 'INA219 I2C High-Side Current Sensor + YF-S201C Food-Grade Hall Flow Sensor',
    chineseSpec: 'INA219 电流检测模块 + YF-S201 食品级 POM 水流传感器 1/2寸',
    usedInSkus: ['OSAE-WATER-05'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Flow & Sensor Factory (specify POM food-grade body)',
    verifiedPartRef: 'INA219 + YF-S201 Food-Grade',
    alibabaSearchQuery: 'INA219 current sensor module YF-S201 food grade hall water flow 1/2',
    alibabaSearchUrl: alibabaUrl('INA219 current sensor module YF-S201 food grade hall water flow 1/2'),
    priceQty25Usd: 4.8,
    priceQty100Usd: 3.9,
    priceQty500Usd: 3.1,
    priceQty1000Usd: 2.6,
    weightGrams: 75,
    hsCode: '9026.10.20',
    qcCheckNote: 'Verify Hall pulse train by air-blow spin test & INA219 I2C address 0x40.',
  },
  {
    partId: 'DISP-OLED-096',
    name: '0.96" I2C White/Yellow-Blue SSD1306 OLED Display (Pre-Soldered Header)',
    chineseSpec: '0.96寸 OLED 显示屏模块 I2C SSD1306 4针 已焊排针',
    usedInSkus: ['OSAE-BRAIN-01', 'OSAE-AGRO-M1', 'OSAE-AGRO-M2', 'OSAE-AGRO-M3', 'OSAE-AGRO-M4', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Shenzhen Display Factory (Duoweisi / Goldenmorning)',
    verifiedPartRef: 'SSD1306 128x64 I2C 0x3C',
    alibabaSearchQuery: '0.96 inch OLED display module I2C SSD1306 4 pin soldered',
    alibabaSearchUrl: alibabaUrl('0.96 inch OLED display module I2C SSD1306 4 pin soldered'),
    priceQty25Usd: 1.75,
    priceQty100Usd: 1.4,
    priceQty500Usd: 1.15,
    priceQty1000Usd: 0.98,
    weightGrams: 10,
    hsCode: '8524.12.00',
    qcCheckNote: 'Check I2C address 0x3C and zero dead pixel rows during bench boot.',
  },
  {
    partId: 'PWR-MOSFET-15A',
    name: '12 V 15 A Dual-MOSFET Trigger Board (AOD4184) + 1N5408 Flyback Diodes',
    chineseSpec: '15A 400W 大功率双MOS管触发开关驱动板 (AOD4184) + 1N5408 续流二极管',
    usedInSkus: ['OSAE-BRAIN-01', 'OSAE-AGRO-M1', 'OSAE-AGRO-M2', 'OSAE-AGRO-M3', 'OSAE-BIOHUB-03', 'OSAE-WATER-05', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Shenzhen Power Module Factory',
    verifiedPartRef: 'AOD4184 15A PWM Board + 1N5408',
    alibabaSearchQuery: '15A 400W dual MOSFET trigger switch module 3.3V PWM 1N5408',
    alibabaSearchUrl: alibabaUrl('15A 400W dual MOSFET trigger switch module 3.3V PWM 1N5408'),
    priceQty25Usd: 1.4,
    priceQty100Usd: 1.05,
    priceQty500Usd: 0.82,
    priceQty1000Usd: 0.68,
    weightGrams: 22,
    hsCode: '8542.39.00',
    qcCheckNote: 'Verify 3.3 V GPIO gate turn-on (full saturation at 3.3 V!) with 12 V 5 A dummy load.',
  },
  {
    partId: 'PWR-BUCK-FUSE-WAGO',
    name: '12 V→5 V 3 A Waterproof Buck + 10 A Inline Blade Fuse + WAGO-Style 221 Lever Pack',
    chineseSpec: 'DC 12V转5V 3A 降压模块 + 10A 汽车保险丝座 + 221 快速接线端子套装',
    usedInSkus: ['OSAE-BRAIN-01', 'OSAE-AGRO-M1', 'OSAE-AGRO-M2', 'OSAE-AGRO-M3', 'OSAE-AGRO-M4', 'OSAE-AGRO-M5', 'OSAE-AGRO-M6', 'OSAE-BIOHUB-03', 'OSAE-WATER-05', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Power & Connector Supplier (specify UL94 V-0 lever nuts)',
    verifiedPartRef: '12V-5V 3A Buck + 10A ATO Fuse + PCT-413',
    alibabaSearchQuery: 'DC 12V to 5V 3A buck converter waterproof 10A inline blade fuse holder lever wire connector',
    alibabaSearchUrl: alibabaUrl('DC 12V to 5V 3A buck converter waterproof 10A inline blade fuse holder lever wire connector'),
    priceQty25Usd: 3.4,
    priceQty100Usd: 2.75,
    priceQty500Usd: 2.2,
    priceQty1000Usd: 1.85,
    weightGrams: 64,
    hsCode: '8504.40.95',
    qcCheckNote: 'Verify 5.0 V ±0.15 V output under 1 A load & confirm 10 A fuse seated cleanly.',
  },
  {
    partId: 'ACT-SOLENOID-NC',
    name: '12 V DC Normally-Closed (NC) 1/2" Food-Grade Nylon/Brass Water Solenoid Valve',
    chineseSpec: 'DC12V 常闭 4分 (G1/2) 食品级尼龙/黄铜水用电磁阀 (断电自动关闭)',
    usedInSkus: ['OSAE-AGRO-M2', 'OSAE-BIOHUB-03', 'OSAE-WATER-05', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Zhejiang/Ningbo Valve Factory (Yuyao Sanlixin / Zhejiang Jichuan)',
    verifiedPartRef: 'FPD-270A / 2W-160-15 12VDC NC',
    alibabaSearchQuery: '12V DC normally closed 1/2 inch food grade water solenoid valve',
    alibabaSearchUrl: alibabaUrl('12V DC normally closed 1/2 inch food grade water solenoid valve'),
    priceQty25Usd: 5.8,
    priceQty100Usd: 4.6,
    priceQty500Usd: 3.7,
    priceQty1000Usd: 3.1,
    weightGrams: 185,
    hsCode: '8481.80.90',
    qcCheckNote: 'Confirm FAIL-CLOSED (zero flow when unpowered!) and 12 V coil resistance ~24–32 Ω.',
  },
  {
    partId: 'ACT-FANS-SERVO',
    name: '2× 12 V Dual-Ball-Bearing 120 mm Fans + 1× MG996R Metal-Gear Damper Servo',
    chineseSpec: '12V 双滚珠 12025 散热风扇 x2 + MG996R 金属齿轮舵机 180度',
    usedInSkus: ['OSAE-AGRO-M1', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Cooling Fan & Servo Factory (insist on Dual-Ball Bearing!)',
    verifiedPartRef: '12025 12V Dual-Ball + MG996R 180°',
    alibabaSearchQuery: '12V 120mm dual ball bearing fan waterproof MG996R metal gear servo',
    alibabaSearchUrl: alibabaUrl('12V 120mm dual ball bearing fan waterproof MG996R metal gear servo'),
    priceQty25Usd: 9.2,
    priceQty100Usd: 7.5,
    priceQty500Usd: 6.1,
    priceQty1000Usd: 5.2,
    weightGrams: 310,
    hsCode: '8414.59.65',
    qcCheckNote: 'Reject cheap sleeve-bearing fans (seize in crop dust in 30 days). Verify 0°→90° servo sweep.',
  },
  {
    partId: 'ACT-MIST-NOZZLES',
    name: '6× 0.2 mm Anti-Drip Brass Mist Nozzles + 120-Mesh Inline Filter + Tees',
    chineseSpec: '0.2mm 防滴漏黄铜高压微雾喷头 x6 + 120目不锈钢过滤网 + 快接三通',
    usedInSkus: ['OSAE-AGRO-M2', 'OSAE-COOP-6IN1'],
    risk: 'alibaba_verified',
    recommendedChannel: 'Alibaba Verified Irrigation Factory (Hebei Plentirain / Chinadrip)',
    verifiedPartRef: '0.2mm Anti-Drip Brass + 120-Mesh',
    alibabaSearchQuery: '0.2mm brass anti drip misting nozzle 120 mesh filter irrigation kit',
    alibabaSearchUrl: alibabaUrl('0.2mm brass anti drip misting nozzle 120 mesh filter irrigation kit'),
    priceQty25Usd: 5.4,
    priceQty100Usd: 4.1,
    priceQty500Usd: 3.2,
    priceQty1000Usd: 2.6,
    weightGrams: 165,
    hsCode: '8424.82.00',
    qcCheckNote: 'Verify Viton/EPDM O-ring & spring anti-drip check valve seated inside every nozzle.',
  },
  {
    partId: 'SAFE-FENCE-CLAMP',
    name: 'Non-Contact Insulated Fence Pickup Saddle + 10 MΩ/TVS Opto Board + 12 V Siren',
    chineseSpec: '非接触式电子围栏感应夹 + 光耦隔离保护板 (TVS保护) + 12V 压电蜂鸣器',
    usedInSkus: ['OSAE-AGRO-M5', 'OSAE-COOP-6IN1'],
    risk: 'print_mechanical',
    recommendedChannel: 'Elecrow / JLCPCB Micro-PCBA (Opto/TVS Clamp) + Alibaba 12 V Piezo Siren',
    verifiedPartRef: 'OSAE-OPTO-CLAMP-v1 + 12V Piezo',
    alibabaSearchQuery: 'PC817 optocoupler isolation board 12V waterproof piezo buzzer siren',
    alibabaSearchUrl: alibabaUrl('PC817 optocoupler isolation board 12V waterproof piezo buzzer siren'),
    priceQty25Usd: 4.9,
    priceQty100Usd: 3.7,
    priceQty500Usd: 2.8,
    priceQty1000Usd: 2.25,
    weightGrams: 72,
    hsCode: '8536.90.85',
    qcCheckNote: 'SAFETY CRITICAL: Hi-pot / continuity check confirming ZERO galvanic path from fence wire to ESP32.',
  },
  {
    partId: 'SAFE-COLIFORM-VIALS',
    name: '2× Coliform / E. coli Presence-Absence Drinking Water Test Vials',
    chineseSpec: '饮用水大肠菌群 / 大肠杆菌 显色快速检测试管 (2支装)',
    usedInSkus: ['OSAE-WATER-05'],
    risk: 'genuine_only',
    recommendedChannel: 'Certified Water-Test Manufacturer (US/EU/ISO-13485 lab reagent supplier)',
    verifiedPartRef: 'Coliform/E.coli P-A MUG Reagent 2-Pack',
    alibabaSearchQuery: 'coliform E. coli drinking water test kit presence absence vials',
    alibabaSearchUrl: alibabaUrl('coliform E. coli drinking water test kit presence absence vials'),
    priceQty25Usd: 5.5,
    priceQty100Usd: 4.4,
    priceQty500Usd: 3.5,
    priceQty1000Usd: 2.9,
    weightGrams: 48,
    hsCode: '3822.19.00',
    qcCheckNote: 'Check ≥18-month shelf life expiration date printed clearly on every vial.',
  },
  {
    partId: 'MECH-IP65-PETG',
    name: 'Pre-Drilled IP65 Junction Box (Bottom Glands) + 3D-Printed PETG Mounts/Flanges',
    chineseSpec: 'IP65 防水接线盒 (底部防水接头) + PETG 户外防紫外线3D打印支架',
    usedInSkus: ['OSAE-AGRO-M2', 'OSAE-AGRO-M4', 'OSAE-AGRO-M6', 'OSAE-BIOHUB-03', 'OSAE-COOP-6IN1'],
    risk: 'print_mechanical',
    recommendedChannel: 'Alibaba IP65 Enclosure Factory + Shenzhen JLCPCB / Elecrow 3D-Print Farm (PETG)',
    verifiedPartRef: 'IP65 ABS 158x90x60 + PG9 Glands + PETG',
    alibabaSearchQuery: 'IP65 waterproof ABS junction box PG9 cable glands enclosure',
    alibabaSearchUrl: alibabaUrl('IP65 waterproof ABS junction box PG9 cable glands enclosure'),
    priceQty25Usd: 4.8,
    priceQty100Usd: 3.6,
    priceQty500Usd: 2.7,
    priceQty1000Usd: 2.1,
    weightGrams: 180,
    hsCode: '3926.90.99',
    qcCheckNote: 'Confirm rubber lid gasket seated and cable glands ONLY on bottom face (drip-loop safe).',
  },
  {
    partId: 'PRINT-POSTER-DECK',
    name: '14-Poster Waterproof Matte-Laminated A3/Tabloid Deck + EN/ES/FR Shopkeeper Book',
    chineseSpec: 'A3 防水亚膜塑封彩色安装海报 (14张套) + 英西法三语采购卡片册 + 牛皮纸邮袋',
    usedInSkus: ['OSAE-POSTERS-14', 'OSAE-BRAIN-01', 'OSAE-AGRO-M1', 'OSAE-AGRO-M2', 'OSAE-AGRO-M3', 'OSAE-AGRO-M4', 'OSAE-AGRO-M5', 'OSAE-AGRO-M6', 'OSAE-BIOHUB-03', 'OSAE-WATER-05', 'OSAE-COOP-6IN1'],
    risk: 'print_mechanical',
    recommendedChannel: 'Day-1 Print-on-Demand Dropship (Gelato/Printful) OR Alibaba Shenzhen Print Factory (≥100 sets)',
    verifiedPartRef: '300gsm Matte Waterproof Laminated 14-Set',
    alibabaSearchQuery: 'custom waterproof laminated A3 instruction poster set kraft mailer printing',
    alibabaSearchUrl: alibabaUrl('custom waterproof laminated A3 instruction poster set kraft mailer printing'),
    priceQty25Usd: 8.5,
    priceQty100Usd: 5.4,
    priceQty500Usd: 3.4,
    priceQty1000Usd: 2.5,
    weightGrams: 420,
    hsCode: '4911.99.80',
    qcCheckNote: 'Verify crisp color polarity icons (RED +12V / BLACK GND / 1N5408 silver stripe) before mass print.',
  },
] as const;

export interface BulkRunQuote {
  sku: ShopSku;
  qty: number;
  mode: FulfillmentMode;
  tariffRatePct: number;
  discountPct: number;
  unitWholesaleUsd: number;
  unitBomCogsUsd: number;
  unitKittingQcUsd: number;
  unitFreightDdpUsd: number;
  unitTariffUsd: number;
  unitComplianceReserveUsd: number;
  unitLandedCostUsd: number;
  unitNetToNgoUsd: number;
  totalRevenueUsd: number;
  totalLandedCostUsd: number;
  totalNetToNgoUsd: number;
  ngoSharePct: number;
  deposit50Usd: number;
  balancePreShip50Usd: number;
  totalWeightKg: number;
  leadTimeDays: string;
}

/**
 * Computes realistic volume-tiered manufacturing, Shenzhen kitting/flashing QC,
 * DDP freight/duties, optional 2026 US tariff sensitivity, wholesale B2B pricing, and 100% net NGO proceeds.
 */
export function calculateBulkRun(
  skuCode: string,
  rawQty: number,
  mode: FulfillmentMode,
  rawTariffPct = 0
): BulkRunQuote {
  const sku = SHOP_CATALOG.find((s) => s.sku === skuCode) ?? SHOP_CATALOG[2];
  const qty = Math.max(10, Math.min(2000, Math.round(rawQty || 25)));
  const tariffRatePct = Math.max(0, Math.min(100, Number(rawTariffPct) || 0));

  // Volume BOM scaling based on verified Alibaba / LCSC tier drops
  const bomFactor = qty >= 1000 ? 0.56 : qty >= 500 ? 0.64 : qty >= 100 ? 0.74 : qty >= 25 ? 0.86 : 0.94;
  const unitBomCogsUsd = Number((sku.cogsUsd * bomFactor).toFixed(2));

  // Kitting + USB firmware flashing + AQL 1.5 QC bench labor (Shenzhen Elecrow/3PL benchmark)
  const baseKitLabor = sku.sku === 'OSAE-POSTERS-14' ? 1.1 : sku.sku === 'OSAE-COOP-6IN1' ? 8.5 : 3.2;
  const laborFactor = qty >= 500 ? 0.55 : qty >= 100 ? 0.72 : 1.0;
  const unitKittingQcUsd = Number((baseKitLabor * laborFactor).toFixed(2));

  // Freight & DDP customs (Dec 2026 Shenzhen benchmark: ~$13.21 median 500g single-parcel DDP)
  const weightKg = sku.weightGrams / 1000;
  let unitFreightDdpUsd = 0;
  let leadTimeDays = '';
  if (mode === 'shenzhen_3pl_dropship') {
    // 1-by-1 YunExpress / 4PX DDP parcel directly from Shenzhen 3PL to end customer
    unitFreightDdpUsd = Number(Math.max(9.5, 8.2 + weightKg * 10.5).toFixed(2));
    leadTimeDays = '6–10 days (per order via YunExpress/4PX DDP)';
  } else if (mode === 'bulk_sea_us3pl') {
    // Bulk Sea DDP to US domestic 3PL shelf + USPS Ground Advantage ($6.50-$9.50 domestic) — beats single-parcel China tariffs
    const seaLeg = Math.max(1.2, weightKg * 2.4);
    const usDomesticLastMile = Math.max(5.8, 4.8 + weightKg * 4.2);
    unitFreightDdpUsd = Number((seaLeg + usDomesticLastMile).toFixed(2));
    leadTimeDays = '2–4 days US domestic (after 32d Sea restock)';
  } else if (mode === 'bulk_air_ddp') {
    // Consolidated carton air freight DDP to school / co-op / US-EU hub
    const perKgRate = qty >= 250 ? 6.8 : qty >= 100 ? 7.9 : 9.4;
    unitFreightDdpUsd = Number(Math.max(2.8, weightKg * perKgRate).toFixed(2));
    leadTimeDays = '12–18 days (build + air DDP)';
  } else {
    // Consolidated ocean / fast-boat DDP (lowest cost for >=100 units)
    const perKgRate = qty >= 500 ? 1.9 : 2.6;
    unitFreightDdpUsd = Number(Math.max(1.2, weightKg * perKgRate).toFixed(2));
    leadTimeDays = '32–42 days (build + sea DDP)';
  }

  // Tariff applied to declared wholesale BOM value (for bulk_sea_us3pl, commercial invoice value is BOM-only vs retail!)
  const customsBasis = mode === 'shenzhen_3pl_dropship' ? sku.retailUsd * 0.55 : unitBomCogsUsd;
  const unitTariffUsd = Number((customsBasis * (tariffRatePct / 100)).toFixed(2));

  // Wholesale / B2B volume discount vs retail (0% for single-order 3PL dropship / US 3PL retail, 8-32% for bulk B2B)
  let discountPct = 0;
  if (mode === 'bulk_air_ddp' || mode === 'bulk_sea_ddp') {
    discountPct = qty >= 500 ? 32 : qty >= 250 ? 25 : qty >= 100 ? 20 : qty >= 25 ? 14 : 8;
  }
  const unitWholesaleUsd = Number((sku.retailUsd * (1 - discountPct / 100)).toFixed(2));

  // Scaled compliance / insurance / payment-escrow reserve
  const unitComplianceReserveUsd = Number(Math.max(1.5, sku.complianceReserveUsd * (qty >= 100 ? 0.55 : 0.78)).toFixed(2));

  const unitLandedCostUsd = Number(
    (unitBomCogsUsd + unitKittingQcUsd + unitFreightDdpUsd + unitTariffUsd + unitComplianceReserveUsd).toFixed(2)
  );
  const unitNetToNgoUsd = Number(Math.max(0, unitWholesaleUsd - unitLandedCostUsd).toFixed(2));

  const totalRevenueUsd = Number((unitWholesaleUsd * qty).toFixed(2));
  const totalLandedCostUsd = Number((unitLandedCostUsd * qty).toFixed(2));
  const totalNetToNgoUsd = Number((unitNetToNgoUsd * qty).toFixed(2));
  const ngoSharePct = totalRevenueUsd > 0 ? Number(((totalNetToNgoUsd / totalRevenueUsd) * 100).toFixed(1)) : 0;

  return {
    sku,
    qty,
    mode,
    tariffRatePct,
    discountPct,
    unitWholesaleUsd,
    unitBomCogsUsd,
    unitKittingQcUsd,
    unitFreightDdpUsd,
    unitTariffUsd,
    unitComplianceReserveUsd,
    unitLandedCostUsd,
    unitNetToNgoUsd,
    totalRevenueUsd,
    totalLandedCostUsd,
    totalNetToNgoUsd,
    ngoSharePct,
    deposit50Usd: Number((totalRevenueUsd * 0.5).toFixed(2)),
    balancePreShip50Usd: Number((totalRevenueUsd * 0.5).toFixed(2)),
    totalWeightKg: Number((weightKg * qty).toFixed(2)),
    leadTimeDays,
  };
}
