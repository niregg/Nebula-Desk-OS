import { describe, expect, it } from "vitest";
import { formatClock } from "../PomodoroApp";

describe("formatClock", () => {
  it("formats 25 minutes as 00:25:00", () => {
    expect(formatClock(25 * 60)).toBe("00:25:00");
  });

  it("formats 1 hour 5 minutes 9 seconds as 01:05:09", () => {
    expect(formatClock(3600 + 5 * 60 + 9)).toBe("01:05:09");
  });
});
