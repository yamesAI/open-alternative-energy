// SPDX-License-Identifier: MIT
// Live Global Sunlight & Climate Kit-Sizer powered by open-source Open-Meteo API
// (https://github.com/open-meteo/open-meteo — free non-commercial, zero API key).

export interface LocalClimateSizing {
  placeLabel: string;
  latitude: number;
  longitude: number;
  avgPeakSunHours: number; // kWh/m^2/day (from MJ/m^2 / 3.6)
  maxTempC: number;
  minTempC: number;
  totalRainMm: number;
  frostWarning: boolean;
  ebike: {
    solarPanelW: number;
    estSolarKmPerDay: number;
    note: string;
  };
  coldroom: {
    pvKw: number;
    pcmKg: number;
    jugs5L: number;
    note: string;
  };
  biohub: {
    panelW: number;
    batteryAh: number;
    mulchCm: number;
    note: string;
  };
  farmcart: {
    solarPanelW: number;
    estSolarLoadsPerDay: number;
    note: string;
  };
  water: {
    panelW: number;
    batteryAh: number;
    estRain40m2Liters7d: number;
    note: string;
  };
}

interface GeoResp {
  results?: Array<{
    name: string;
    admin1?: string;
    country?: string;
    latitude: number;
    longitude: number;
  }>;
}

interface ForecastResp {
  daily?: {
    shortwave_radiation_sum?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_sum?: number[];
  };
}

export async function fetchLocalClimateSizing(query: string): Promise<LocalClimateSizing> {
  const clean = query.trim();
  if (!clean) throw new Error('Please enter a town or city name.');

  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(clean)}&count=1&language=en&format=json`;
  const geoRes = await fetch(geoUrl);
  if (!geoRes.ok) throw new Error('Geocoding lookup failed. Please try again.');
  const geoData = (await geoRes.json()) as GeoResp;
  const hit = geoData.results?.[0];
  if (!hit) throw new Error(`Could not find "${clean}". Try a nearby city name.`);

  const wxUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${hit.latitude}&longitude=${hit.longitude}` +
    `&daily=shortwave_radiation_sum,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=7`;
  const wxRes = await fetch(wxUrl);
  if (!wxRes.ok) throw new Error('Weather & solar radiation lookup failed.');
  const wxData = (await wxRes.json()) as ForecastResp;
  const d = wxData.daily;
  if (!d?.shortwave_radiation_sum?.length) {
    throw new Error('Solar radiation data unavailable for this location.');
  }

  const radMj = d.shortwave_radiation_sum.filter((v) => Number.isFinite(v));
  const avgMj = radMj.reduce((a, b) => a + b, 0) / Math.max(1, radMj.length);
  const avgPeakSunHours = Math.max(1.0, avgMj / 3.6);

  const tmaxArr = d.temperature_2m_max ?? [25];
  const tminArr = d.temperature_2m_min ?? [12];
  const rainArr = d.precipitation_sum ?? [0];

  const maxTempC = Math.max(...tmaxArr);
  const minTempC = Math.min(...tminArr);
  const totalRainMm = rainArr.reduce((a, b) => a + (b || 0), 0);
  const frostWarning = minTempC <= 2.0;

  // Kit #1 E-Bike solar commuting estimate (~10 Wh/km assist, 75% solar system efficiency)
  const ebikePanelW = avgPeakSunHours >= 5.0 ? 150 : avgPeakSunHours >= 3.5 ? 200 : 260;
  const estSolarWh = ebikePanelW * avgPeakSunHours * 0.72;
  const estSolarKmPerDay = Math.round(estSolarWh / 10);

  // Kit #2 Solar Cold Room (6 m3 co-op reference scaled by peak sun & heat)
  const heatFactor = maxTempC >= 36 ? 1.3 : maxTempC >= 28 ? 1.1 : 0.9;
  const pvKw = Number(Math.max(1.0, Math.min(3.5, (1.4 * heatFactor * 5.0) / Math.max(2.2, avgPeakSunHours))).toFixed(1));
  const pcmKg = Math.round(140 * heatFactor);
  const jugs5L = Math.ceil(pcmKg / 4.4);

  // Kit #3 Permaculture BioHub (12 V LiFePO4)
  const bioPanelW = avgPeakSunHours >= 4.5 ? 10 : avgPeakSunHours >= 3.0 ? 15 : 20;
  const bioBattAh = avgPeakSunHours >= 4.0 ? 8 : 12;
  const mulchCm = maxTempC >= 33 || totalRainMm < 5 ? 10 : 6;

  // Kit #4 48 V Electric Farm Cart (~18 Wh per 150 kg uphill 100 m trip, 72% solar charging eff)
  const cartPanelW = avgPeakSunHours >= 4.5 ? 120 : avgPeakSunHours >= 3.2 ? 180 : 250;
  const cartSolarWh = cartPanelW * avgPeakSunHours * 0.72;
  const estSolarLoadsPerDay = Math.max(8, Math.round(cartSolarWh / 18));

  // Kit #5 12 V Solar Rainwater UV-LED Purifier (~14 Wh/day for 40 L/day household; 40 m^2 roof @ 80% runoff)
  const waterPanelW = avgPeakSunHours >= 4.0 ? 20 : avgPeakSunHours >= 2.8 ? 30 : 40;
  const waterBattAh = avgPeakSunHours >= 4.0 ? 10 : 12;
  const estRain40m2Liters7d = Math.round(totalRainMm * 40 * 0.8);

  const placeLabel = [hit.name, hit.admin1, hit.country].filter(Boolean).join(', ');

  return {
    placeLabel,
    latitude: hit.latitude,
    longitude: hit.longitude,
    avgPeakSunHours,
    maxTempC,
    minTempC,
    totalRainMm,
    frostWarning,
    ebike: {
      solarPanelW: ebikePanelW,
      estSolarKmPerDay,
      note:
        avgPeakSunHours >= 4.5
          ? 'Strong solar resource — stationary or canopy MPPT charging works great.'
          : 'Lower winter/cloudy sun — use 260 W stationary panel or hybrid grid+solar charging.',
    },
    coldroom: {
      pvKw,
      pcmKg,
      jugs5L,
      note:
        maxTempC >= 34
          ? 'High heat load — prioritize 100 mm+ PIR insulation and shade roof over panels.'
          : 'Moderate heat load — 4% salt-water PCM jugs easily bridge overnight hours.',
    },
    biohub: {
      panelW: bioPanelW,
      batteryAh: bioBattAh,
      mulchCm,
      note: frostWarning
        ? '⚠️ Sub-2 °C nights detected! Use a LiFePO4 pack with low-temp charge cutoff (never charge LiFePO4 below 0 °C) and rely on firmware frost valve lockout.'
        : totalRainMm >= 15
          ? 'Significant rain forecast — capacitive soil sensing will automatically pause irrigation to save water.'
          : 'Dry 7-day stretch — apply deep mulch to cut soil evaporation by ~45%.',
    },
    farmcart: {
      solarPanelW: cartPanelW,
      estSolarLoadsPerDay,
      note: totalRainMm >= 15
        ? 'Wet/muddy week ahead — stick to 4 km/h crawl speed and keep the mechanical parking brake engaged when loading.'
        : 'Shares the exact 48 V battery & shed solar charger with Kit 01 E-Bike.',
    },
    water: {
      panelW: waterPanelW,
      batteryAh: waterBattAh,
      estRain40m2Liters7d,
      note: frostWarning
        ? '❄️ Sub-2 °C nights forecast — mount UV-C quartz sleeve indoors above freezing so firmware frost lockout does not trip.'
        : estRain40m2Liters7d >= 200
          ? 'Strong weekly rainfall — first-flush diverter will keep your storage tank clean before 5 µm + 1 µm UV-C.'
          : 'Dry 7-day window — draw from shaded rainwater storage tank and check 5 µm sediment cartridge.',
    },
  };
}
