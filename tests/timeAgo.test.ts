import { describe, expect, it } from "vitest";
import { chooseLocale, formatTimeAgo } from "../src/i18n";

const now = Date.parse("2026-12-05T12:00:00Z");
const ago = (minutes: number) => now - minutes * 60_000;

describe("formatTimeAgo", () => {
  it("says how long ago within a week, in the current language", async () => {
    await chooseLocale("en");
    expect(formatTimeAgo(ago(5), now)).toBe("5 minutes ago");
    expect(formatTimeAgo(ago(95), now)).toBe("1 hour 35 min ago");
    expect(formatTimeAgo(ago(360), now)).toBe("6 hours ago");
    expect(formatTimeAgo(ago(24 * 60), now)).toBe("1 day ago");
    await chooseLocale("ru");
    expect(formatTimeAgo(ago(5), now)).toBe("5 минут назад");
    expect(formatTimeAgo(ago(95), now)).toBe("1 час 35 мин назад");
    expect(formatTimeAgo(ago(360), now)).toBe("6 часов назад");
    expect(formatTimeAgo(ago(24 * 60), now)).toBe("1 день назад");
    await chooseLocale("de");
    expect(formatTimeAgo(ago(95), now)).toBe("vor 1 Stunde 35 Min.");
    await chooseLocale("en");
  });

  it("shows the date from a week back", async () => {
    await chooseLocale("en");
    expect(formatTimeAgo(ago(8 * 24 * 60), now)).toMatch(/2026/);
  });
});
