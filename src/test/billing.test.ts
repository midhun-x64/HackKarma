import { describe, it, expect } from "vitest";
import { calculateKSEBBill } from "@/lib/billing";

describe("calculateKSEBBill", () => {
  it("returns zero energy charge for 0 units", () => {
    const bill = calculateKSEBBill(0);
    expect(bill.energyCharge).toBe(0);
    expect(bill.grandTotal).toBeCloseTo(100); // fixed charge only
  });

  it("correctly charges slab 1 only (≤50 units)", () => {
    const bill = calculateKSEBBill(50);
    expect(bill.slabs).toHaveLength(1);
    expect(bill.slabs[0].units).toBe(50);
    expect(bill.slabs[0].rate).toBe(3.15);
    expect(bill.energyCharge).toBeCloseTo(157.5);
  });

  it("correctly charges slabs 1+2 at exactly 100 units", () => {
    const bill = calculateKSEBBill(100);
    expect(bill.slabs).toHaveLength(2);
    const totalEnergy = 50 * 3.15 + 50 * 3.7;
    expect(bill.energyCharge).toBeCloseTo(totalEnergy);
  });

  it("correctly charges all 6 slabs for high usage (300 units)", () => {
    const bill = calculateKSEBBill(300);
    expect(bill.slabs).toHaveLength(6);
    // Last slab: 50 units at ₹8.80
    const lastSlab = bill.slabs[bill.slabs.length - 1];
    expect(lastSlab.rate).toBe(8.8);
    expect(lastSlab.units).toBe(50);
  });

  it("adds fixed charge of ₹100", () => {
    const bill = calculateKSEBBill(50);
    expect(bill.fixedCharge).toBe(100);
  });

  it("adds electricity duty of 10% of energy charge", () => {
    const bill = calculateKSEBBill(50);
    expect(bill.electricityDuty).toBeCloseTo(bill.energyCharge * 0.1);
  });

  it("adds FCA of ₹0.30 per unit", () => {
    const bill = calculateKSEBBill(100);
    expect(bill.fca).toBeCloseTo(100 * 0.3);
  });

  it("grand total equals sum of all components", () => {
    const bill = calculateKSEBBill(250);
    const expected = bill.energyCharge + bill.fixedCharge + bill.electricityDuty + bill.fca;
    expect(bill.grandTotal).toBeCloseTo(expected);
  });

  it("handles large usage (1000 units) without error", () => {
    const bill = calculateKSEBBill(1000);
    expect(bill.grandTotal).toBeGreaterThan(0);
    expect(bill.totalUnits).toBe(1000);
  });

  it("returns totalUnits equal to input", () => {
    expect(calculateKSEBBill(175).totalUnits).toBe(175);
  });
});
