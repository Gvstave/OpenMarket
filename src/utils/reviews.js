export function computeReviewStats(reviews = []) {
    const count = reviews.length;
    if (!count) return null;

    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    const breakdown = {};
    [1, 2, 3, 4, 5].forEach((star) => {
        const matching = reviews.filter((review) => review.rating === star).length;
        breakdown[star] = Math.round((matching / count) * 100);
    });
    return { average: total / count, count, breakdown };
}

// Rating shown on cards and pages comes from the reviews that exist, never from typed-in numbers.
export function withReviewStats(product, reviews = []) {
    const stats = computeReviewStats(reviews);
    if (!stats) return product;
    return { ...product, rating: stats.average, reviewsSummary: stats };
}
