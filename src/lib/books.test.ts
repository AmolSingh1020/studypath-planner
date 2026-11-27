import { describe, expect, it } from "vitest";
import { studentPrice } from "./books";
describe("store pricing", () => {
  it("charges 20% of the list price", () => {
    expect(studentPrice(650)).toBe(130);
    expect(studentPrice(999)).toBe(199.8);
  });
});
