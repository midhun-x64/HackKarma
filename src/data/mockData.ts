// ─── ENERGY: Hourly (today) — realistic household pattern ────────────────────
// Low at night, spike morning routine, dip midday, big evening spike
export const hourlyEnergy = [
  { time: "12AM", kWh: 0.18 }, { time: "1AM",  kWh: 0.14 }, { time: "2AM",  kWh: 0.12 },
  { time: "3AM",  kWh: 0.11 }, { time: "4AM",  kWh: 0.13 }, { time: "5AM",  kWh: 0.28 },
  { time: "6AM",  kWh: 0.74 }, { time: "7AM",  kWh: 1.42 }, { time: "8AM",  kWh: 1.35 },
  { time: "9AM",  kWh: 0.96 }, { time: "10AM", kWh: 0.82 }, { time: "11AM", kWh: 0.91 },
  { time: "12PM", kWh: 1.08 }, { time: "1PM",  kWh: 0.87 }, { time: "2PM",  kWh: 0.73 },
  { time: "3PM",  kWh: 0.68 }, { time: "4PM",  kWh: 0.79 }, { time: "5PM",  kWh: 1.21 },
  { time: "6PM",  kWh: 1.84 }, { time: "7PM",  kWh: 2.16 }, { time: "8PM",  kWh: 2.08 },
  { time: "9PM",  kWh: 1.73 }, { time: "10PM", kWh: 1.12 }, { time: "11PM", kWh: 0.54 },
];

// ─── ENERGY: Daily (Mon–Sun) ──────────────────────────────────────────────────
export const dailyEnergy = [
  { day: "Mon", kWh: 16.2 },
  { day: "Tue", kWh: 14.8 },
  { day: "Wed", kWh: 17.4 },
  { day: "Thu", kWh: 15.6 },
  { day: "Fri", kWh: 18.1 },
  { day: "Sat", kWh: 22.3 },
  { day: "Sun", kWh: 20.7 },
];

// ─── ENERGY: Weekly (Week 1–4) ────────────────────────────────────────────────
export const weeklyEnergy = [
  { week: "Week 1", kWh: 112.4 },
  { week: "Week 2", kWh: 126.8 },
  { week: "Week 3", kWh: 108.2 },
  { week: "Week 4", kWh: 134.5 },
];

// ─── ENERGY: Monthly (Jan–Dec, seasonal variation for Kerala) ─────────────────
// Summer (Mar–May) high AC load; monsoon (Jun–Sep) moderate; winter low
export const monthlyEnergy = [
  { month: "Jan", kWh: 398 },
  { month: "Feb", kWh: 412 },
  { month: "Mar", kWh: 478 },
  { month: "Apr", kWh: 524 },
  { month: "May", kWh: 561 },
  { month: "Jun", kWh: 486 },
  { month: "Jul", kWh: 452 },
  { month: "Aug", kWh: 441 },
  { month: "Sep", kWh: 468 },
  { month: "Oct", kWh: 432 },
  { month: "Nov", kWh: 391 },
  { month: "Dec", kWh: 408 },
];

// ─── WATER: Hourly ────────────────────────────────────────────────────────────
// Morning peak (shower, cooking), evening peak (cooking, bathing)
export const hourlyWater = [
  { time: "12AM", litres: 4  }, { time: "1AM",  litres: 2  }, { time: "2AM",  litres: 2  },
  { time: "3AM",  litres: 1  }, { time: "4AM",  litres: 2  }, { time: "5AM",  litres: 8  },
  { time: "6AM",  litres: 38 }, { time: "7AM",  litres: 64 }, { time: "8AM",  litres: 52 },
  { time: "9AM",  litres: 28 }, { time: "10AM", litres: 18 }, { time: "11AM", litres: 14 },
  { time: "12PM", litres: 22 }, { time: "1PM",  litres: 16 }, { time: "2PM",  litres: 12 },
  { time: "3PM",  litres: 10 }, { time: "4PM",  litres: 14 }, { time: "5PM",  litres: 32 },
  { time: "6PM",  litres: 58 }, { time: "7PM",  litres: 72 }, { time: "8PM",  litres: 68 },
  { time: "9PM",  litres: 34 }, { time: "10PM", litres: 18 }, { time: "11PM", litres: 8  },
];

// ─── WATER: Daily ─────────────────────────────────────────────────────────────
export const dailyWater = [
  { day: "Mon", litres: 480 },
  { day: "Tue", litres: 512 },
  { day: "Wed", litres: 468 },
  { day: "Thu", litres: 534 },
  { day: "Fri", litres: 498 },
  { day: "Sat", litres: 621 },
  { day: "Sun", litres: 587 },
];

// ─── WATER: Weekly ────────────────────────────────────────────────────────────
export const weeklyWater = [
  { week: "Week 1", litres: 3420 },
  { week: "Week 2", litres: 3680 },
  { week: "Week 3", litres: 3290 },
  { week: "Week 4", litres: 3810 },
];

// ─── WATER: Monthly ───────────────────────────────────────────────────────────
export const monthlyWater = [
  { month: "Jan", litres: 12800 },
  { month: "Feb", litres: 11600 },
  { month: "Mar", litres: 13400 },
  { month: "Apr", litres: 14200 },
  { month: "May", litres: 15100 },
  { month: "Jun", litres: 13800 },
  { month: "Jul", litres: 14600 },
  { month: "Aug", litres: 15300 },
  { month: "Sep", litres: 13200 },
  { month: "Oct", litres: 12600 },
  { month: "Nov", litres: 12100 },
  { month: "Dec", litres: 12900 },
];

// ─── Room breakdown ───────────────────────────────────────────────────────────
export const roomBreakdown = [
  { name: "AC Unit",     kWh: 8.4,  percent: 36 },
  { name: "Kitchen",     kWh: 4.6,  percent: 20 },
  { name: "Living Room", kWh: 3.8,  percent: 16 },
  { name: "Bedroom 1",   kWh: 2.8,  percent: 12 },
  { name: "Bedroom 2",   kWh: 2.1,  percent:  9 },
  { name: "Bathroom",    kWh: 1.6,  percent:  7 },
];

// ─── Constants ────────────────────────────────────────────────────────────────
export const CONNECTED_LOAD_KW = 2;

// ─── Derived values ───────────────────────────────────────────────────────────
export const todayEnergyKWh   = parseFloat(hourlyEnergy.reduce((s, d) => s + d.kWh, 0).toFixed(2));
export const todayWaterLitres = hourlyWater.reduce((s, d) => s + d.litres, 0);

const weekTotal  = dailyEnergy.reduce((s, d) => s + d.kWh, 0);
const dailyAvg   = weekTotal / dailyEnergy.length;
export const dayOfMonth       = 22;
export const monthUnitsSoFar  = Math.round(dailyAvg * dayOfMonth);
export const remainingDays    = 30 - dayOfMonth;
export const projectedMonthUnits = Math.round(monthUnitsSoFar + dailyAvg * remainingDays);

// ─── Peak helpers ─────────────────────────────────────────────────────────────
export function getPeakIndex<T extends Record<string, number | string>>(
  data: T[], key: keyof T
): number {
  return data.reduce((maxI, d, i, arr) => Number(d[key]) > Number(arr[maxI][key]) ? i : maxI, 0);
}

export const peakHourIdx = getPeakIndex(hourlyEnergy, "kWh");
export const peakDayIdx  = getPeakIndex(dailyEnergy,  "kWh");
export const peakWeekIdx = getPeakIndex(weeklyEnergy, "kWh");
