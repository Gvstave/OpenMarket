import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { readJSON, writeJSON } from "../lib/storage";
import { normalizePhone } from "../utils/whatsapp";

const WANTED_KEY = "om_wanted";
export const WANTED_EXPIRY_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

const WantedContext = createContext(null);

export function WantedProvider({ children }) {
    const [posts, setPosts] = useState(() => readJSON(WANTED_KEY, []));
    // Fixed when the page loads so rendering stays predictable.
    const [now] = useState(() => Date.now());

    const commit = useCallback((next) => {
        if (!writeJSON(WANTED_KEY, next)) {
            throw new Error("Browser storage is full, so the request could not be saved.");
        }
        setPosts(next);
    }, []);

    const addPost = useCallback(
        (input, author) => {
            const post = {
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
                authorId: author.id,
                authorName: author.name || author.shopName || "Buyer",
                title: input.title.trim(),
                description: input.description.trim(),
                category: input.category || "",
                budget: input.budget === "" ? null : Number(input.budget),
                location: input.location.trim(),
                whatsapp: normalizePhone(input.whatsapp),
                status: "open",
            };
            commit([post, ...posts]);
            return post;
        },
        [posts, commit]
    );

    const closePost = useCallback(
        (id) => commit(posts.map((post) => (post.id === id ? { ...post, status: "closed" } : post))),
        [posts, commit]
    );

    const removePost = useCallback((id) => commit(posts.filter((post) => post.id !== id)), [posts, commit]);

    const removePostsBy = useCallback((authorId) => commit(posts.filter((post) => post.authorId !== authorId)), [posts, commit]);

    const activePosts = useMemo(
        () => posts.filter((post) => post.status === "open" && now - new Date(post.createdAt).getTime() < WANTED_EXPIRY_DAYS * DAY_MS),
        [posts, now]
    );

    const value = useMemo(
        () => ({ posts, activePosts, now, addPost, closePost, removePost, removePostsBy }),
        [posts, activePosts, now, addPost, closePost, removePost, removePostsBy]
    );

    return <WantedContext.Provider value={value}>{children}</WantedContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWanted() {
    const context = useContext(WantedContext);
    if (!context) {
        throw new Error("useWanted must be used inside WantedProvider");
    }
    return context;
}
