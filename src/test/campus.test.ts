import { describe, it, expect } from "vitest";
import { foods, getBill, splitBill, budgetBalance } from "@/lib/campus";
describe("Campus ordering rules", () => {
  it("offers meals strictly under ₹99", () => {
    const meals = foods.filter((f) => !f.combo && f.price < 99);
    expect(meals.map((f) => f.price)).toEqual([89, 69, 79]);
  });
  it("offers affordable combos strictly under ₹149", () => {
    expect(foods.filter((f) => f.combo && f.price < 149).map((f) => f.price)).toEqual([
      129, 139, 119,
    ]);
  });
  it("calculates cart totals with student discount and delivery", () => {
    expect(getBill([{ foodId: "paneer", quantity: 1, member: "You" }], "CAMPUS20")).toEqual({
      subtotal: 89,
      discount: 18,
      delivery: 20,
      total: 91,
    });
  });
  it("caps the 20 percent offer at ₹60", () => {
    expect(getBill([{ foodId: "paneer", quantity: 5, member: "You" }], "CAMPUS20").discount).toBe(
      60,
    );
  });
  it("gives free delivery at ₹199 or more", () => {
    expect(getBill([{ foodId: "pizza", quantity: 2, member: "You" }], "").delivery).toBe(20);
    expect(
      getBill(
        [
          { foodId: "pizza", quantity: 2, member: "You" },
          { foodId: "dosa", quantity: 1, member: "You" },
        ],
        "",
      ).delivery,
    ).toBe(0);
  });
  it("splits the total fairly without losing rupees", () => {
    const items = [
      { foodId: "paneer", quantity: 1, member: "You" },
      { foodId: "dosa", quantity: 1, member: "Riya" },
    ];
    expect(splitBill(items, 178)).toEqual([
      { name: "You", cost: 89, amount: 100 },
      { name: "Riya", cost: 69, amount: 78 },
    ]);
  });
  it("deducts the final order amount from the weekly budget", () => {
    expect(
      budgetBalance(1000, [{ id: "CS1", items: [], total: 91, step: 0, created: "12:00" }]),
    ).toBe(909);
  });
  it("does not charge for an empty cart", () => {
    expect(getBill([], "")).toEqual({ subtotal: 0, discount: 0, delivery: 0, total: 0 });
  });
});
