import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { readJSON, writeJSON } from "../lib/storage";
import { slugify } from "../utils/format";

const INQUIRIES_KEY = "om_inquiries";

const InquiriesContext = createContext(null);

// An "inquiry" is an order that was sent to a seller on WhatsApp. It is the order record:
// what was asked for, from whom, and where it stands.
export function InquiriesProvider({ children }) {
    const [inquiries, setInquiries] = useState(() => readJSON(INQUIRIES_KEY, []));

    const commit = useCallback((next) => {
        writeJSON(INQUIRIES_KEY, next);
        setInquiries(next);
    }, []);

    const createInquiry = useCallback(
        ({ buyer, shop, items }) => {
            const inquiry = {
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
                buyerId: buyer.id,
                buyerName: buyer.name || buyer.email,
                ownerId: shop.ownerId,
                shopSlug: slugify(shop.name),
                shopName: shop.name,
                items: items.map((item) => ({
                    productId: item.productId,
                    name: item.name,
                    slug: item.slug,
                    price: item.price,
                    quantity: item.quantity,
                })),
                total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
                status: "new",
            };
            commit([inquiry, ...inquiries]);
            return inquiry;
        },
        [inquiries, commit]
    );

    const setStatus = useCallback(
        (id, status) => commit(inquiries.map((inquiry) => (inquiry.id === id ? { ...inquiry, status } : inquiry))),
        [inquiries, commit]
    );

    const removeForUser = useCallback(
        (userId) => commit(inquiries.filter((inquiry) => inquiry.buyerId !== userId && inquiry.ownerId !== userId)),
        [inquiries, commit]
    );

    const hasCompleted = useCallback(
        (buyerId, productId) =>
            inquiries.some(
                (inquiry) =>
                    inquiry.buyerId === buyerId &&
                    inquiry.status === "completed" &&
                    inquiry.items.some((item) => item.productId === productId)
            ),
        [inquiries]
    );

    const value = useMemo(
        () => ({ inquiries, createInquiry, setStatus, removeForUser, hasCompleted }),
        [inquiries, createInquiry, setStatus, removeForUser, hasCompleted]
    );

    return <InquiriesContext.Provider value={value}>{children}</InquiriesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useInquiries() {
    const context = useContext(InquiriesContext);
    if (!context) {
        throw new Error("useInquiries must be used inside InquiriesProvider");
    }
    return context;
}
