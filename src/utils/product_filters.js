export const SORT_OPTIONS = [
    { value: "relevance", label: "Best match" },
    { value: "price-asc", label: "Price: low to high" },
    { value: "price-desc", label: "Price: high to low" },
    { value: "rating", label: "Highest rated" },
    { value: "newest", label: "Newest" },
];

const searchableText = (product) =>
    [product.name, product.category, product.soldBy, product.description].join(" ").toLowerCase();

const relevanceScore = (product, tokens) => {
    const name = product.name.toLowerCase();
    return tokens.reduce((score, token) => {
        if (name.startsWith(token)) return score + 3;
        if (name.includes(token)) return score + 2;
        return score + 1;
    }, 0);
};

export function matchesQuery(product, query) {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) {
        return true;
    }
    const text = searchableText(product);
    return tokens.every((token) => text.includes(token));
}

export function filterProducts(products, { q = "", category = "", seller = "", min = "", max = "" }) {
    const minPrice = min === "" ? null : Number(min);
    const maxPrice = max === "" ? null : Number(max);

    return products.filter((product) => {
        if (!matchesQuery(product, q)) return false;
        if (category && product.category !== category) return false;
        if (seller && product.soldBy !== seller) return false;
        if (minPrice !== null && !Number.isNaN(minPrice) && product.price < minPrice) return false;
        if (maxPrice !== null && !Number.isNaN(maxPrice) && product.price > maxPrice) return false;
        return true;
    });
}

export function sortProducts(products, sort, q = "") {
    const list = [...products];
    switch (sort) {
        case "price-asc":
            return list.sort((a, b) => a.price - b.price);
        case "price-desc":
            return list.sort((a, b) => b.price - a.price);
        case "rating":
            return list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        case "newest":
            return list.sort((a, b) => b.id - a.id);
        default: {
            const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
            if (!tokens.length) return list;
            return list.sort((a, b) => relevanceScore(b, tokens) - relevanceScore(a, tokens));
        }
    }
}

export function countBy(products, key) {
    const counts = new Map();
    products.forEach((product) => {
        counts.set(product[key], (counts.get(product[key]) ?? 0) + 1);
    });
    return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}
