import { useEffect, useMemo, useState } from "react";
import { CartContext } from "./cart-context";

const STORAGE_KEY = "openmarket-cart";

const loadCart = () => {
    const storedCart = localStorage.getItem(STORAGE_KEY);
    if (!storedCart) {
        return [];
    }

    try {
        const parsedCart = JSON.parse(storedCart);
        return Array.isArray(parsedCart) ? parsedCart : [];
    } catch (error) {
        console.warn("Could not read the saved cart; starting with an empty cart.", error);
        return [];
    }
};

export function CartProvider({ children }) {
    const [items, setItems] = useState(loadCart);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }, [items]);

    const addItem = (product, quantity = 1) => {
        setItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.id === product.id);
            if (existingItem) {
                return currentItems.map((item) => item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
                );
            }

            return [...currentItems, { ...product, quantity }];
        });
    };

    const removeItem = (productId) => {
        setItems((currentItems) => currentItems.filter((item) => item.id !== productId));
    };

    const value = useMemo(() => ({ items, addItem, removeItem }), [items]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
