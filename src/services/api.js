import { readJSON, writeJSON, removeKey } from "../lib/storage";

// Set VITE_API_URL (for example http://localhost:8080/api) to talk to the Spring Boot backend.
// When it is not set the app falls back to browser storage so the frontend works on its own.
const BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
const TOKEN_KEY = "om_token";

export const API_ENABLED = BASE.length > 0;

export const getToken = () => readJSON(TOKEN_KEY, null);
export const setToken = (token) => writeJSON(TOKEN_KEY, token);
export const clearToken = () => removeKey(TOKEN_KEY);

export async function request(path, { method = "GET", body } = {}) {
    const headers = { "Content-Type": "application/json" };
    const token = getToken();
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    let response;
    try {
        response = await fetch(`${BASE}${path}`, {
            method,
            headers,
            body: body === undefined ? undefined : JSON.stringify(body),
        });
    } catch {
        throw new Error("Could not reach the server. Check your connection and try again.");
    }

    const data = await response.json().catch(() => null);
    if (!response.ok) {
        throw new Error(data?.message || `Request failed (${response.status})`);
    }
    return data;
}
