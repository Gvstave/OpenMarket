import { readJSON, writeJSON } from "../lib/storage";
import { API_ENABLED, request } from "./api";

const MESSAGES_KEY = "om_contact_messages";

export async function sendContactMessage(message) {
    if (API_ENABLED) {
        return request("/contact", { method: "POST", body: message });
    }
    // Without a backend the message is kept in this browser so it is not silently lost.
    const stored = readJSON(MESSAGES_KEY, []);
    writeJSON(MESSAGES_KEY, [...stored, { ...message, sentAt: new Date().toISOString() }]);
    return { ok: true };
}
