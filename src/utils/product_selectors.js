import { discountPercent } from "./format";

export const getProductBySlug = (products, slug) => products.find((product) => product.slug === slug);

export const getRelatedProducts = (products, product, limit = 4) => {
    if (!product) {
        return [];
    }

    const explicit = (product.relatedProductIds ?? [])
        .map((id) => products.find((item) => item.id === id))
        .filter((item) => item && item.id !== product.id);

    if (explicit.length >= limit) {
        return explicit.slice(0, limit);
    }

    // Top up with other products from the same category.
    const filler = products.filter(
        (item) =>
            item.id !== product.id &&
            item.category === product.category &&
            !explicit.some((picked) => picked.id === item.id)
    );
    return [...explicit, ...filler].slice(0, limit);
};

export const getProductsByCategory = (products, category) =>
    products.filter((product) => product.category === category);

export const getProductsBySeller = (products, seller) =>
    products.filter((product) => product.soldBy === seller);

export const getDealProducts = (products) =>
    products
        .filter((product) => discountPercent(product.price, product.originalPrice))
        .sort(
            (a, b) =>
                discountPercent(b.price, b.originalPrice) - discountPercent(a.price, a.originalPrice)
        );

export const getMostReviewedProducts = (products, limit = 5) =>
    [...products]
        .sort((a, b) => (b.reviewsSummary?.count ?? 0) - (a.reviewsSummary?.count ?? 0))
        .slice(0, limit);
