// Kerala KSEB Progressive Slab Billing

export interface SlabDetail {
  label: string;
  units: number;
  rate: number;
  charge: number;
}

export interface BillBreakdown {
  slabs: SlabDetail[];
  energyCharge: number;
  fixedCharge: number;
  electricityDuty: number;
  fca: number;
  grandTotal: number;
  totalUnits: number;
}

const SLABS = [
  { limit: 50,  rate: 3.15, label: "0–50 units"   },
  { limit: 100, rate: 3.70, label: "51–100 units"  },
  { limit: 150, rate: 4.80, label: "101–150 units" },
  { limit: 200, rate: 6.40, label: "151–200 units" },
  { limit: 250, rate: 7.60, label: "201–250 units" },
  { limit: Infinity, rate: 8.80, label: "Above 250 units" },
];

export function calculateKSEBBill(units: number): BillBreakdown {
  const slabs: SlabDetail[] = [];
  let energyCharge = 0;
  let remaining = units;
  let prev = 0;

  for (const slab of SLABS) {
    if (remaining <= 0) break;
    const slabMax = slab.limit === Infinity ? Infinity : slab.limit - prev;
    const consumed = Math.min(remaining, slabMax);
    const charge = consumed * slab.rate;
    if (consumed > 0) {
      slabs.push({ label: slab.label, units: consumed, rate: slab.rate, charge });
      energyCharge += charge;
    }
    remaining -= consumed;
    prev = slab.limit === Infinity ? prev : slab.limit;
  }

  const fixedCharge      = 100;                     // ₹100 for 2 kW
  const electricityDuty  = energyCharge * 0.10;     // 10%
  const fca              = units * 0.30;             // ₹0.30/unit
  const grandTotal       = energyCharge + fixedCharge + electricityDuty + fca;

  return { slabs, energyCharge, fixedCharge, electricityDuty, fca, grandTotal, totalUnits: units };
}
