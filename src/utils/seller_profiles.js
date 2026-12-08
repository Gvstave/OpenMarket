import { slugify } from "./format";

const emptySeller = (slug, name) => ({
    slug,
    name,
    ownerId: null,
    whatsapp: "",
    logo: "",
    description: "",
    category: "",
    region: "",
    productIds: [],
    categoryCounts: new Map(),
    reviewCount: 0,
    ratingTotal: 0,
});

// A seller is a shop record (contact and profile) combined with the products listed under its name.
export function buildSellers(products, shops = []) {
    const sellers = new Map();

    shops.forEach((shop) => {
        const slug = slugify(shop.name);
        const seller = sellers.get(slug) ?? emptySeller(slug, shop.name);
        Object.assign(seller, {
            ownerId: shop.ownerId ?? null,
            whatsapp: shop.whatsapp ?? "",
            logo: shop.logo ?? "",
            description: shop.description ?? "",
            category: shop.category ?? "",
            region: shop.region ?? "",
        });
        sellers.set(slug, seller);
    });

    products.forEach((product) => {
        const slug = slugify(product.soldBy);
        const seller = sellers.get(slug) ?? emptySeller(slug, product.soldBy);
        const reviews = product.reviewsSummary?.count ?? 0;
        seller.productIds.push(product.id);
        seller.categoryCounts.set(product.category, (seller.categoryCounts.get(product.category) ?? 0) + 1);
        seller.reviewCount += reviews;
        seller.ratingTotal += (product.reviewsSummary?.average ?? 0) * reviews;
        sellers.set(slug, seller);
    });

    return [...sellers.values()].map(({ categoryCounts, ratingTotal, ...seller }) => {
        const categories = [...categoryCounts.entries()].map(([name, count]) => ({ name, count }));
        return {
            ...seller,
            categories,
            itemCount: seller.productIds.length,
            rating: seller.reviewCount ? ratingTotal / seller.reviewCount : null,
            about: categories.length
                ? `Sells ${categories.map((category) => category.name).join(", ")}.`
                : "This shop has not listed any products yet.",
        };
    });
}

export const getSellerBySlug = (sellers, slug) => sellers.find((seller) => seller.slug === slug);
