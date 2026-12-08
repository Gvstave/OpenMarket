import { describe, expect, it } from "vitest";
import { validatePassword } from "../utils/validators";
import { computeReviewStats, withReviewStats } from "../utils/reviews";
import { filterProducts, sortProducts } from "../utils/product_filters";
import { buildSellers } from "../utils/seller_profiles";
import { maxQuantityFor } from "../utils/stock";

describe("validatePassword", () => {
    it("requires length, a letter and a number", () => {
        expect(validatePassword("short1")).not.toBe("");
        expect(validatePassword("onlyletters")).not.toBe("");
        expect(validatePassword("12345678")).not.toBe("");
        expect(validatePassword("goodpass1")).toBe("");
    });
});

describe("review stats", () => {
    const reviews = [{ rating: 5 }, { rating: 4 }, { rating: 5 }, { rating: 1 }];
    it("computes the average, count and percentage breakdown", () => {
        const stats = computeReviewStats(reviews);
        expect(stats.count).toBe(4);
        expect(stats.average).toBeCloseTo(3.75);
        expect(stats.breakdown[5]).toBe(50);
        expect(stats.breakdown[2]).toBe(0);
    });
    it("returns null when there are no reviews", () => {
        expect(computeReviewStats([])).toBeNull();
    });
    it("replaces the rating on a product only when reviews exist", () => {
        const product = { id: 1, rating: null, reviewsSummary: null };
        expect(withReviewStats(product, [])).toBe(product);
        expect(withReviewStats(product, reviews).rating).toBeCloseTo(3.75);
    });
});

const products = [
    { id: 1, name: "Clay Pot", category: "Home & Garden", soldBy: "Kabwe Crafts", price: 50, description: "hand made", rating: 4, reviewsSummary: { count: 2, average: 4 } },
    { id: 2, name: "Basket", category: "Home & Garden", soldBy: "Kabwe Crafts", price: 30, description: "woven", rating: 5, reviewsSummary: { count: 1, average: 5 } },
    { id: 3, name: "Phone case", category: "Accessories", soldBy: "Lusaka Gadgets", price: 90, description: "silicone", rating: null, reviewsSummary: null },
];

describe("filtering and sorting", () => {
    it("matches every word across name, category, seller and description", () => {
        expect(filterProducts(products, { q: "kabwe woven" }).map((p) => p.id)).toEqual([2]);
    });
    it("applies category and price limits", () => {
        expect(filterProducts(products, { category: "Home & Garden", min: "40" }).map((p) => p.id)).toEqual([1]);
        expect(filterProducts(products, { max: "60" }).map((p) => p.id)).toEqual([1, 2]);
    });
    it("sorts by price", () => {
        expect(sortProducts(products, "price-asc").map((p) => p.id)).toEqual([2, 1, 3]);
        expect(sortProducts(products, "price-desc").map((p) => p.id)).toEqual([3, 1, 2]);
    });
});

describe("buildSellers", () => {
    it("combines shop records with their products and weights ratings by review count", () => {
        const sellers = buildSellers(products, [{ ownerId: "u1", name: "Kabwe Crafts", whatsapp: "260977123456" }]);
        const kabwe = sellers.find((s) => s.slug === "kabwe-crafts");
        expect(kabwe.ownerId).toBe("u1");
        expect(kabwe.whatsapp).toBe("260977123456");
        expect(kabwe.itemCount).toBe(2);
        expect(kabwe.reviewCount).toBe(3);
        expect(kabwe.rating).toBeCloseTo((4 * 2 + 5) / 3);
    });
    it("keeps shops that have no products yet", () => {
        const sellers = buildSellers([], [{ ownerId: "u2", name: "New Shop" }]);
        expect(sellers).toHaveLength(1);
        expect(sellers[0].itemCount).toBe(0);
        expect(sellers[0].rating).toBeNull();
    });
});

describe("maxQuantityFor", () => {
    it("is limited by stock, and 99 when stock is not counted", () => {
        expect(maxQuantityFor({ stock: 3 })).toBe(3);
        expect(maxQuantityFor({ stock: null })).toBe(99);
        expect(maxQuantityFor({ stock: 500 })).toBe(99);
    });
});
