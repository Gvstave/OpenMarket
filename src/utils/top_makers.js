// Top sellers are ranked by how many reviews their products have received.
export function getTopMakers(sellers, products, limit = 3) {
    return sellers
        .filter((seller) => seller.itemCount > 0)
        .sort((a, b) => b.reviewCount - a.reviewCount || b.itemCount - a.itemCount)
        .slice(0, limit)
        .map((seller) => ({
            ...seller,
            images: seller.productIds
                .map((id) => products.find((product) => product.id === id)?.images?.[0])
                .filter(Boolean)
                .slice(0, 3),
        }));
}
