import { describe, expect, it } from "vitest";
import { buildWhatsAppLink, formatPhone, isValidPhone, normalizePhone, orderMessage } from "../utils/whatsapp";

describe("normalizePhone", () => {
    it("accepts the ways Zambian numbers are written", () => {
        expect(normalizePhone("0977123456")).toBe("260977123456");
        expect(normalizePhone("0977 123 456")).toBe("260977123456");
        expect(normalizePhone("977123456")).toBe("260977123456");
        expect(normalizePhone("260977123456")).toBe("260977123456");
        expect(normalizePhone("+260 977 123 456")).toBe("260977123456");
        expect(normalizePhone("00260977123456")).toBe("260977123456");
    });
    it("accepts other countries when written with + or 00", () => {
        expect(normalizePhone("+27 82 123 4567")).toBe("27821234567");
    });
    it("rejects things that are not phone numbers", () => {
        expect(normalizePhone("")).toBe("");
        expect(normalizePhone("hello")).toBe("");
        expect(normalizePhone("12345")).toBe("");
        expect(normalizePhone("+12")).toBe("");
        expect(isValidPhone("097712")).toBe(false);
    });
});

describe("formatPhone", () => {
    it("groups Zambian numbers", () => {
        expect(formatPhone("0977123456")).toBe("+260 97 712 3456");
    });
});

describe("buildWhatsAppLink", () => {
    it("builds a wa.me link with an encoded message", () => {
        const link = buildWhatsAppLink("0977123456", "Hello & welcome\nLine 2");
        expect(link).toBe("https://wa.me/260977123456?text=Hello%20%26%20welcome%0ALine%202");
    });
    it("returns an empty string for an invalid number", () => {
        expect(buildWhatsAppLink("nope", "hi")).toBe("");
    });
});

describe("orderMessage", () => {
    it("lists items, links and the total", () => {
        const message = orderMessage({
            shopName: "Kabwe Crafts",
            buyerName: "Ann",
            origin: "https://openmarket.example",
            items: [
                { name: "Clay pot", slug: "clay-pot-1", price: 50, quantity: 2 },
                { name: "Basket", slug: "basket-2", price: 30, quantity: 1 },
            ],
        });
        expect(message).toContain("Hello Kabwe Crafts");
        expect(message).toContain("1. Clay pot x2 at K50.00 each");
        expect(message).toContain("https://openmarket.example/product/basket-2");
        expect(message).toContain("Total: K130.00");
        expect(message).toContain("My name is Ann");
    });
});
