import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { readJSON, writeJSON } from "../lib/storage";
import { slugify } from "../utils/format";
import { withReviewStats } from "../utils/reviews";
import { buildSellers } from "../utils/seller_profiles";
import { useReviews } from "./reviews-context";

const PRODUCTS_KEY = "om_custom_products";
const SHOPS_KEY = "om_shops";
// Set VITE_DEMO_DATA=true to load sample products while developing. Never set it in production.
const DEMO_MODE = import.meta.env.VITE_DEMO_DATA === "true";
const STORAGE_FULL = "Browser storage is full. Remove old listings or connect image storage (see README).";

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
    const { reviewsByProduct } = useReviews();
    const [customProducts, setCustomProducts] = useState(() => readJSON(PRODUCTS_KEY, []));
    const [storedShops, setStoredShops] = useState(() => readJSON(SHOPS_KEY, []));
    const [demoProducts, setDemoProducts] = useState([]);

    useEffect(() => {
        if (!DEMO_MODE) return undefined;
        let cancelled = false;
        import("../demo/demo_products").then((module) => {
            if (!cancelled) setDemoProducts(module.default);
        });
        return () => {
            cancelled = true;
        };
    }, []);

    const commitProducts = useCallback((next) => {
        if (!writeJSON(PRODUCTS_KEY, next)) {
            throw new Error(STORAGE_FULL);
        }
        setCustomProducts(next);
    }, []);

    const addProduct = useCallback(
        (input, shop) => {
            const id = Date.now();
            const product = {
                id,
                slug: `${slugify(input.name)}-${id.toString(36)}`,
                name: input.name.trim(),
                category: input.category,
                price: Number(input.price),
                originalPrice: input.originalPrice ? Number(input.originalPrice) : null,
                stock: input.stock === "" || input.stock === null || input.stock === undefined ? null : Number(input.stock),
                rating: null,
                images: input.images,
                badge: "New",
                description: input.description.trim(),
                soldBy: shop.name,
                ownerId: shop.ownerId,
                features: input.features,
                specifications: {},
                reviewsSummary: null,
                relatedProductIds: [],
            };
            commitProducts([...customProducts, product]);
            return product;
        },
        [customProducts, commitProducts]
    );

    const updateProduct = useCallback(
        (id, input) => {
            const patch = {
                name: input.name.trim(),
                category: input.category,
                price: Number(input.price),
                originalPrice: input.originalPrice ? Number(input.originalPrice) : null,
                stock: input.stock === "" || input.stock === null || input.stock === undefined ? null : Number(input.stock),
                images: input.images,
                description: input.description.trim(),
                features: input.features,
            };
            commitProducts(customProducts.map((product) => (product.id === id ? { ...product, ...patch } : product)));
        },
        [customProducts, commitProducts]
    );

    const removeProduct = useCallback(
        (id) => commitProducts(customProducts.filter((product) => product.id !== id)),
        [customProducts, commitProducts]
    );

    const saveShop = useCallback(
        (shop) => {
            const next = [...storedShops.filter((entry) => entry.ownerId !== shop.ownerId), shop];
            if (!writeJSON(SHOPS_KEY, next)) {
                throw new Error(STORAGE_FULL);
            }
            setStoredShops(next);
        },
        [storedShops]
    );

    const removeOwnerData = useCallback(
        (ownerId) => {
            writeJSON(PRODUCTS_KEY, customProducts.filter((product) => product.ownerId !== ownerId));
            writeJSON(SHOPS_KEY, storedShops.filter((shop) => shop.ownerId !== ownerId));
            setCustomProducts((current) => current.filter((product) => product.ownerId !== ownerId));
            setStoredShops((current) => current.filter((shop) => shop.ownerId !== ownerId));
        },
        [customProducts, storedShops]
    );

    const products = useMemo(
        () => [...demoProducts, ...customProducts].map((product) => withReviewStats(product, reviewsByProduct[product.id])),
        [demoProducts, customProducts, reviewsByProduct]
    );

    const sellers = useMemo(() => buildSellers(products, storedShops), [products, storedShops]);

    const value = useMemo(
        () => ({ products, sellers, shops: storedShops, addProduct, updateProduct, removeProduct, saveShop, removeOwnerData }),
        [products, sellers, storedShops, addProduct, updateProduct, removeProduct, saveShop, removeOwnerData]
    );

    return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCatalog() {
    const context = useContext(CatalogContext);
    if (!context) {
        throw new Error("useCatalog must be used inside CatalogProvider");
    }
    return context;
}
