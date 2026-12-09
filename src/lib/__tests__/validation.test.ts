import { describe, expect, it } from "vitest";
import {
  loginSchema,
  noteUpdateSchema,
  questCreateSchema,
  registerSchema,
  sessionCompleteSchema,
} from "../validation";
import { checkRateLimit } from "../rate-limit";

describe("validation schemas", () => {
  it("accepts valid registration payload", () => {
    const res = registerSchema.safeParse({
      email: "nova@nebula.dev",
      username: "nova_01",
      password: "securepassword123",
    });
    expect(res.success).toBe(true);
  });

  it("rejects weak password and invalid username", () => {
    const res = registerSchema.safeParse({
      email: "nova@nebula.dev",
      username: "bad user!",
      password: "123",
    });
    expect(res.success).toBe(false);
  });

  it("validates quest creation bounds", () => {
    expect(questCreateSchema.safeParse({ title: "Read docs", xpReward: 25 }).success).toBe(true);
    expect(questCreateSchema.safeParse({ title: "", xpReward: 25 }).success).toBe(false);
    expect(questCreateSchema.safeParse({ title: "Too high", xpReward: 9999 }).success).toBe(false);
  });

  it("validates focus session bounds and login", () => {
    expect(sessionCompleteSchema.safeParse({ mode: "focus", durationSecs: 1500 }).success).toBe(true);
    expect(sessionCompleteSchema.safeParse({ mode: "invalid", durationSecs: 1500 }).success).toBe(false);
    expect(loginSchema.safeParse({ email: "a@b.com", password: "secret" }).success).toBe(true);
    expect(noteUpdateSchema.safeParse({ content: "Hello cosmos" }).success).toBe(true);
  });
});

describe("rate limiter", () => {
  it("blocks requests exceeding maxRequests in window", () => {
    const key = `test-key-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    const blocked = checkRateLimit(key, 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSecs).toBeGreaterThanOrEqual(1);
  });
});
