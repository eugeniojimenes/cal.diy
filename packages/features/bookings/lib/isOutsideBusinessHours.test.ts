import { describe, expect, it } from "vitest";
import { isOutsideBusinessHours } from "./isOutsideBusinessHours";

describe("isOutsideBusinessHours", () => {
  // 2026-09-02 is a Wednesday, 2026-09-05 a Saturday.
  it("returns false inside business hours", () => {
    expect(isOutsideBusinessHours("2026-09-02T12:00:00Z", "UTC")).toBe(false);
    expect(isOutsideBusinessHours("2026-09-02T09:00:00Z", "UTC")).toBe(false);
    expect(isOutsideBusinessHours("2026-09-02T17:59:00Z", "UTC")).toBe(false);
  });

  it("returns true before and after business hours", () => {
    expect(isOutsideBusinessHours("2026-09-02T08:59:00Z", "UTC")).toBe(true);
    expect(isOutsideBusinessHours("2026-09-02T18:00:00Z", "UTC")).toBe(true);
  });

  it("returns true on weekends", () => {
    expect(isOutsideBusinessHours("2026-09-05T12:00:00Z", "UTC")).toBe(true);
  });

  it("evaluates the time in the given timezone", () => {
    // Noon UTC is 09:00 in Sao Paulo (UTC-3) but 04:00 in Los Angeles.
    expect(isOutsideBusinessHours("2026-09-02T12:00:00Z", "America/Sao_Paulo")).toBe(false);
    expect(isOutsideBusinessHours("2026-09-02T12:00:00Z", "America/Los_Angeles")).toBe(true);
  });

  it("returns false for an invalid date", () => {
    expect(isOutsideBusinessHours("not-a-date", "UTC")).toBe(false);
  });
});
