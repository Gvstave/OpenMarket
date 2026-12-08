import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { readJSON, writeJSON } from "../lib/storage";
import { maxQuantityFor } from "../utils/stock";
import { useCatalog } from "./catalog-context";

const CART_KEY = "om_cart";
const CartContext = createContext(null);

export function CartProvider({ children }) {
    const { products } = useCatalog();
    const [lines, setLines] = useState(() => readJSON(CART_KEY, []));

    useEffect(() => {
        writeJSON(CART_KEY, lines);
    }, [lines]);

    const clamp = useCallback(
        (productId, quantity) => {
            const product = products.find((item) => item.id === productId);
            return Math.min(maxQuantityFor(product), Math.max(1, Math.round(quantity) || 1));
        },
        [products]
    );

    const addItem = useCallback(
        (productId, quantity = 1) => {
            setLines((current) => {
                const existing = current.find((line) => line.productId === productId);
                if (existing) {
                    return current.map((line) =>
                        line.productId === productId ? { ...line, quantity: clamp(productId, line.quantity + quantity) } : line
                    );
                }
                return [...current, { productId, quantity: clamp(productId, quantity) }];
            });
        },
        [clamp]
    );

    const setQuantity = useCallback(
        (productId, quantity) => {
            setLines((current) =>
                current.map((line) => (line.productId === productId ? { ...line, quantity: clamp(productId, quantity) } : line))
            );
        },
        [clamp]
    );

    const removeItem = useCallback((productId) => {
        setLines((current) => current.filter((line) => line.productId !== productId));
    }, []);

    const removeItems = useCallback((productIds) => {
        setLines((current) => current.filter((line) => !productIds.includes(line.productId)));
    }, []);

    const clearCart = useCallback(() => setLines([]), []);

    const items = useMemo(
        () =>
            lines
                .map((line) => ({ ...line, product: products.find((product) => product.id === line.productId) }))
                .filter((line) => line.product),
        [lines, products]
    );

    const count = items.reduce((total, line) => total + line.quantity, 0);
    const subtotal = items.reduce((total, line) => total + line.product.price * line.quantity, 0);

    const value = useMemo(
        () => ({ items, count, subtotal, addItem, setQuantity, removeItem, removeItems, clearCart }),
        [items, count, subtotal, addItem, setQuantity, removeItem, removeItems, clearCart]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }
    return context;
}
