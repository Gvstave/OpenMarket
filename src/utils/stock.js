export const MAX_QUANTITY = 99;

// The most of this product one order can contain, based on the seller's stock count.
export const maxQuantityFor = (product) =>
    product?.stock != null ? Math.min(MAX_QUANTITY, product.stock) : MAX_QUANTITY;
