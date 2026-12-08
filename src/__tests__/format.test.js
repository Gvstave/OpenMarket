import { describe, expect, it } from "vitest";
import { discountPercent, formatPrice, getInitials, slugify, timeAgo } from "../utils/format";

describe("formatPrice", () => {
    it("shows kwacha with separators and two decimals", () => {
        expect(formatPrice(1250)).toBe("K1,250.00");
        expect(formatPrice("12.5")).toBe("K12.50");
    });
    it("returns an empty string for missing or invalid values", () => {
        expect(formatPrice(null)).toBe("");
        expect(formatPrice("")).toBe("");
        expect(formatPrice("abc")).toBe("");
    });
});

describe("slugify and initials", () => {
    it("makes url-safe slugs", () => {
        expect(slugify("Home & Garden")).toBe("home-and-garden");
        expect(slugify('  UltraBook Pro 14" ')).toBe("ultrabook-pro-14");
    });
    it("takes up to two initials", () => {
        expect(getInitials("kabwe crafts zambia")).toBe("KC");
    });
});

describe("discountPercent", () => {
    it("rounds the saving", () => {
        expect(discountPercent(65, 89)).toBe(27);
    });
    it("is null when there is no real discount", () => {
        expect(discountPercent(50, 50)).toBeNull();
        expect(discountPercent(60, 50)).toBeNull();
        expect(discountPercent(50, null)).toBeNull();
    });
});

describe("timeAgo", () => {
    const now = new Date("2026-12-07T12:00:00Z").getTime();
    it("describes recent and older times", () => {
        expect(timeAgo("2026-12-07T11:59:40Z", now)).toBe("just now");
        expect(timeAgo("2026-12-07T11:30:00Z", now)).toBe("30 min ago");
        expect(timeAgo("2026-12-07T09:00:00Z", now)).toBe("3 h ago");
        expect(timeAgo("2026-12-05T12:00:00Z", now)).toBe("2 days ago");
    });
});
