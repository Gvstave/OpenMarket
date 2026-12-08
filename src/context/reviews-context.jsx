import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { readJSON, writeJSON } from "../lib/storage";

const REVIEWS_KEY = "om_reviews";

const ReviewsContext = createContext(null);

export function ReviewsProvider({ children }) {
    const [reviewsByProduct, setReviewsByProduct] = useState(() => readJSON(REVIEWS_KEY, {}));

    const addReview = useCallback(
        (productId, review) => {
            const next = { ...reviewsByProduct, [productId]: [review, ...(reviewsByProduct[productId] ?? [])] };
            if (!writeJSON(REVIEWS_KEY, next)) {
                throw new Error("Could not save your review because browser storage is full.");
            }
            setReviewsByProduct(next);
        },
        [reviewsByProduct]
    );

    const value = useMemo(() => ({ reviewsByProduct, addReview }), [reviewsByProduct, addReview]);

    return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useReviews() {
    const context = useContext(ReviewsContext);
    if (!context) {
        throw new Error("useReviews must be used inside ReviewsProvider");
    }
    return context;
}
