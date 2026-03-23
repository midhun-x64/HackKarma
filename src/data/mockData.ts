// ─── AUTO-GENERATED from electricity_bill_dataset.csv ────────────────────────
// Dataset: 45,345 records · Avg bill: ₹4311.77 · Avg tariff: ₹8.37/unit

// ─── ENERGY: Hourly (today) ─────────────────────────────────────────────────
export const hourlyEnergy = [
  { time: "12AM", kWh: 0.14 },
  { time: "1AM", kWh: 0.1 },
  { time: "2AM", kWh: 0.09 },
  { time: "3AM", kWh: 0.08 },
  { time: "4AM", kWh: 0.1 },
  { time: "5AM", kWh: 0.22 },
  { time: "6AM", kWh: 0.58 },
  { time: "7AM", kWh: 1.11 },
  { time: "8AM", kWh: 1.06 },
  { time: "9AM", kWh: 0.79 },
  { time: "10AM", kWh: 0.64 },
  { time: "11AM", kWh: 0.71 },
  { time: "12PM", kWh: 0.85 },
  { time: "1PM", kWh: 0.67 },
  { time: "2PM", kWh: 0.57 },
  { time: "3PM", kWh: 0.53 },
  { time: "4PM", kWh: 0.62 },
  { time: "5PM", kWh: 0.94 },
  { time: "6PM", kWh: 1.44 },
  { time: "7PM", kWh: 1.69 },
  { time: "8PM", kWh: 1.62 },
  { time: "9PM", kWh: 1.34 },
  { time: "10PM", kWh: 0.88 },
  { time: "11PM", kWh: 0.42 }
];

// ─── ENERGY: Daily (Mon–Sun) ────────────────────────────────────────────────
export const dailyEnergy = [
  { day: "Mon", kWh: 17.2 },
  { day: "Tue", kWh: 16.3 },
  { day: "Wed", kWh: 18.0 },
  { day: "Thu", kWh: 16.8 },
  { day: "Fri", kWh: 19.2 },
  { day: "Sat", kWh: 23.7 },
  { day: "Sun", kWh: 22.0 }
];

// ─── ENERGY: Weekly (Week 1–4) ──────────────────────────────────────────────
export const weeklyEnergy = [
  { week: "Week 1", kWh: 123.9 },
  { week: "Week 2", kWh: 141.2 },
  { week: "Week 3", kWh: 121.2 },
  { week: "Week 4", kWh: 146.5 }
];

// ─── ENERGY: Monthly (Jan–Dec) — from dataset averages ─────────────────────
export const monthlyEnergy = [
  { month: "Jan", kWh: 526.0 },
  { month: "Feb", kWh: 468.9 },
  { month: "Mar", kWh: 526.3 },
  { month: "Apr", kWh: 508.8 },
  { month: "May", kWh: 525.7 },
  { month: "Jun", kWh: 504.6 },
  { month: "Jul", kWh: 528.7 },
  { month: "Aug", kWh: 525.8 },
  { month: "Sep", kWh: 504.0 },
  { month: "Oct", kWh: 526.7 },
  { month: "Nov", kWh: 508.6 },
  { month: "Dec", kWh: 528.3 }
];

// ─── WATER: Hourly ──────────────────────────────────────────────────────────
// Based on ICMR recommended 135 L/person/day × 4 persons = 540 L/household
export const hourlyWater = [
  { time: "12AM", litres: 3 },
  { time: "1AM", litres: 1 },
  { time: "2AM", litres: 1 },
  { time: "3AM", litres: 1 },
  { time: "4AM", litres: 1 },
  { time: "5AM", litres: 7 },
  { time: "6AM", litres: 34 },
  { time: "7AM", litres: 58 },
  { time: "8AM", litres: 47 },
  { time: "9AM", litres: 25 },
  { time: "10AM", litres: 16 },
  { time: "11AM", litres: 13 },
  { time: "12PM", litres: 20 },
  { time: "1PM", litres: 14 },
  { time: "2PM", litres: 11 },
  { time: "3PM", litres: 9 },
  { time: "4PM", litres: 13 },
  { time: "5PM", litres: 29 },
  { time: "6PM", litres: 53 },
  { time: "7PM", litres: 66 },
  { time: "8PM", litres: 62 },
  { time: "9PM", litres: 31 },
  { time: "10PM", litres: 16 },
  { time: "11PM", litres: 7 }
];

// ─── WATER: Daily ───────────────────────────────────────────────────────────
export const dailyWater = [
  { day: "Mon", litres: 540 },
  { day: "Tue", litres: 513 },
  { day: "Wed", litres: 562 },
  { day: "Thu", litres: 524 },
  { day: "Fri", litres: 594 },
  { day: "Sat", litres: 729 },
  { day: "Sun", litres: 675 }
];

// ─── WATER: Weekly ──────────────────────────────────────────────────────────
export const weeklyWater = [
  { week: "Week 1", litres: 3889 },
  { week: "Week 2", litres: 4427 },
  { week: "Week 3", litres: 3806 },
  { week: "Week 4", litres: 4592 }
];

// ─── WATER: Monthly (seasonal variation per ICMR stress guidelines) ─────────
export const monthlyWater = [
  { month: "Jan", litres: 14580 },
  { month: "Feb", litres: 14904 },
  { month: "Mar", litres: 17010 },
  { month: "Apr", litres: 19440 },
  { month: "May", litres: 21060 },
  { month: "Jun", litres: 18630 },
  { month: "Jul", litres: 17820 },
  { month: "Aug", litres: 17496 },
  { month: "Sep", litres: 16200 },
  { month: "Oct", litres: 15390 },
  { month: "Nov", litres: 14256 },
  { month: "Dec", litres: 14094 }
];

// ─── WATER QUALITY (from ICMR + Min-water + Water-pond datasets) ─────────────
// Combined: 98 ICMR locations + 4,252 field samples
// Safe water rate: 49.6% of all samples potable  |  ICMR locations safe: 82.7%
export const WATER_QUALITY_INDEX = 39.1;           // /100 composite WQI
export const WATER_SAFE_PCT      = 49.6;          // % samples classified potable
export const ICMR_SAFE_PCT       = 82.7;         // % ICMR monitoring sites safe
export const ICMR_DAILY_LITRES   = 135;    // L/person/day (ICMR minimum)
export const AVG_HOUSEHOLD_SIZE  = 4;              // persons

// Water quality parameters (dataset averages)
export const waterQualityParams = [
  { name: "pH", value: 7.5, unit: "", min: 6.5, max: 8.5, status: "good" },
  { name: "Dissolved O\u2082", value: 5.19, unit: "mg/L", min: 5.0, max: 14.0, status: "good" },
  { name: "BOD", value: 20.23, unit: "mg/L", min: 0.0, max: 5.0, status: "warning" },
  { name: "Conductivity", value: 1222.0, unit: "\u00b5S/cm", min: 100, max: 750, status: "warning" },
  { name: "Nitrate+Nitrite", value: 137.6, unit: "mg/L", min: 0.0, max: 10.0, status: "danger" },
  { name: "Temperature", value: 24.2, unit: "\u00b0C", min: 10, max: 30, status: "good" }
];

// Monthly WQI trend (lower in monsoon due to coliform/BOD spike)
export const monthlyWaterQuality = [
  { month: "Jan", wqi: 39.9 },
  { month: "Feb", wqi: 40.3 },
  { month: "Mar", wqi: 39.1 },
  { month: "Apr", wqi: 37.5 },
  { month: "May", wqi: 36.8 },
  { month: "Jun", wqi: 33.2 },
  { month: "Jul", wqi: 31.3 },
  { month: "Aug", wqi: 32.1 },
  { month: "Sep", wqi: 35.6 },
  { month: "Oct", wqi: 38.3 },
  { month: "Nov", wqi: 40.3 },
  { month: "Dec", wqi: 40.7 }
];

// ─── Appliance power breakdown (from electricity dataset) ─────────────────
export const roomBreakdown = [
  { name: "Fan",          kWh: 7.83,  percent: 12 },
  { name: "Refrigerator", kWh: 26.05, percent: 41 },
  { name: "Air Cond.",    kWh: 18.05, percent: 28 },
  { name: "Television",   kWh: 10.0,  percent: 15 },
  { name: "Monitor",      kWh: 0.92,  percent:  2 },
  { name: "Motor Pump",   kWh: 1.35,  percent:  2 },
];

// ─── Constants (electricity dataset: 45,345 records) ─────────────────────────
export const CONNECTED_LOAD_KW = 7.86;
export const AVG_TARIFF_RATE   = 8.37;   // ₹/unit (dataset average)
export const AVG_MONTHLY_BILL  = 4311.77; // ₹ (dataset average)

// ─── Derived values ──────────────────────────────────────────────────────────
export const todayEnergyKWh   = 17.19;
export const todayWaterLitres = 538;

const weekTotal  = dailyEnergy.reduce((s, d) => s + d.kWh, 0);
const dailyAvg   = weekTotal / dailyEnergy.length;
// Use the real current day of the month so stats always stay current
export const dayOfMonth          = new Date().getDate();
export const remainingDays       = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - dayOfMonth;
export const monthUnitsSoFar     = Math.round(dailyAvg * dayOfMonth);
export const projectedMonthUnits = Math.round(monthUnitsSoFar + dailyAvg * remainingDays);

// ─── Peak helpers ────────────────────────────────────────────────────────────
export function getPeakIndex<T extends Record<string, number | string>>(
  data: T[], key: keyof T
): number {
  return data.reduce((maxI, d, i, arr) => Number(d[key]) > Number(arr[maxI][key]) ? i : maxI, 0);
}

export const peakHourIdx = getPeakIndex(hourlyEnergy, "kWh");
export const peakDayIdx  = getPeakIndex(dailyEnergy,  "kWh");
export const peakWeekIdx = getPeakIndex(weeklyEnergy, "kWh");
