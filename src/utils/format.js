// Prices are in Zambian kwacha. Change these two lines to switch currency everywhere.
export const CURRENCY = "K";
export const CURRENCY_CODE = "ZMW";

export const formatPrice = (value) => {
    const amount = Number(value);
    if (value === null || value === undefined || value === "" || Number.isNaN(amount)) {
        return "";
    }
    return `${CURRENCY}${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const slugify = (text = "") =>
    text
        .toString()
        .trim()
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export const getInitials = (name = "") =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("");

export const discountPercent = (price, originalPrice) => {
    if (!price || !originalPrice || originalPrice <= price) {
        return null;
    }
    return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export function timeAgo(iso, now = Date.now()) {
    const seconds = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
    if (seconds < 60) return "just now";
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours} h ago`;
    const days = Math.round(hours / 24);
    if (days < 30) return `${days} ${days === 1 ? "day" : "days"} ago`;
    return new Date(iso).toLocaleDateString();
}
