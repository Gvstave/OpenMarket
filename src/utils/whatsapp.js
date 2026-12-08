import { formatPrice } from "./format";

// Returns the number in international format without "+" (for wa.me links), or "" if invalid.
// Accepts 0977123456, 977123456, 260977123456, +260 977 123 456 and other countries written with + or 00.
export function normalizePhone(input) {
    if (!input) return "";
    const text = String(input).trim();
    const digits = text.replace(/\D/g, "");
    if (!digits) return "";

    if (text.startsWith("+") || text.startsWith("00")) {
        const international = text.startsWith("00") ? digits.slice(2) : digits;
        return /^\d{8,15}$/.test(international) ? international : "";
    }
    if (digits.startsWith("260") && digits.length === 12) return digits;
    if (digits.startsWith("0") && digits.length === 10) return `260${digits.slice(1)}`;
    if (digits.length === 9) return `260${digits}`;
    return "";
}

export const isValidPhone = (input) => normalizePhone(input) !== "";

export function formatPhone(input) {
    const number = normalizePhone(input);
    if (number.startsWith("260") && number.length === 12) {
        return `+260 ${number.slice(3, 5)} ${number.slice(5, 8)} ${number.slice(8)}`;
    }
    return number ? `+${number}` : "";
}

export function buildWhatsAppLink(phone, message) {
    const number = normalizePhone(phone);
    if (!number) return "";
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function orderMessage({ shopName, buyerName, items, origin }) {
    const lines = items.map(
        (item, index) =>
            `${index + 1}. ${item.name} x${item.quantity} at ${formatPrice(item.price)} each\n   ${origin}/product/${item.slug}`
    );
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return [
        `Hello ${shopName}, I found these on OpenMarket and would like to order:`,
        "",
        ...lines,
        "",
        `Total: ${formatPrice(total)}`,
        `My name is ${buyerName}. Is this available, and how can we arrange payment and delivery?`,
    ].join("\n");
}

export const shopMessage = ({ shopName, buyerName }) =>
    `Hello ${shopName}, this is ${buyerName}. I found your shop on OpenMarket and have a question.`;

export const wantedReplyMessage = ({ posterName, title, responderName, origin }) =>
    [
        `Hello ${posterName}, I saw your request on OpenMarket: "${title}".`,
        `I may be able to help. My name is ${responderName}.`,
        `${origin}/wanted`,
    ].join("\n");
