import { useEffect } from "react";

const SITE = "OpenMarket";

function setMeta(selector, attributes) {
    let element = document.head.querySelector(selector);
    if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
    }
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
}

// Sets the browser tab title and the description / link-preview tags for the current page.
export function usePageMeta(title, description) {
    useEffect(() => {
        const fullTitle = title ? `${title} | ${SITE}` : SITE;
        document.title = fullTitle;
        const text = description || "OpenMarket is an online marketplace for independent sellers.";
        setMeta('meta[name="description"]', { name: "description", content: text });
        setMeta('meta[property="og:title"]', { property: "og:title", content: fullTitle });
        setMeta('meta[property="og:description"]', { property: "og:description", content: text });
    }, [title, description]);
}
