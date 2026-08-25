import { describe, expect, it } from "vitest";
import { isOutsideBusinessHours } from "../../utils/dates";

describe("isOutsideBusinessHours", () => {
  // 2024-02-08 is a Thursday (business day)
  it("returns false for a weekday slot inside business hours", () => {
    expect(isOutsideBusinessHours("2024-02-08T10:30:00.000Z", "UTC")).toBe(false);
  });

  it("returns true for a weekday slot before business hours start", () => {
    expect(isOutsideBusinessHours("2024-02-08T08:00:00.000Z", "UTC")).toBe(true);
  });

  it("returns true for a weekday slot at/after business hours end", () => {
    expect(isOutsideBusinessHours("2024-02-08T18:00:00.000Z", "UTC")).toBe(true);
  });

  it("returns false for a weekday slot right before business hours end", () => {
    expect(isOutsideBusinessHours("2024-02-08T17:59:00.000Z", "UTC")).toBe(false);
  });

  // 2024-02-10 is a Saturday
  it("returns true for a weekend slot even during typical business hours", () => {
    expect(isOutsideBusinessHours("2024-02-10T10:30:00.000Z", "UTC")).toBe(true);
  });

  it("evaluates the hour in the given timezone, not UTC", () => {
    // 10:30 UTC on a Thursday is 07:30 in America/Sao_Paulo (UTC-3), before business hours.
    expect(isOutsideBusinessHours("2024-02-08T10:30:00.000Z", "America/Sao_Paulo")).toBe(true);
    // The same instant is within business hours in UTC.
    expect(isOutsideBusinessHours("2024-02-08T10:30:00.000Z", "UTC")).toBe(false);
  });
});
