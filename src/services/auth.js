import { readJSON, writeJSON, removeKey } from "../lib/storage";
import { slugify } from "../utils/format";
import { API_ENABLED, request, setToken, clearToken } from "./api";

const USERS_KEY = "om_users";
const SESSION_KEY = "om_session";
const ATTEMPTS_KEY = "om_login_attempts";
const MAX_ATTEMPTS = 5;
const LOCK_MS = 5 * 60 * 1000;

const normalizeEmail = (email) => email.trim().toLowerCase();

async function hashPassword(password) {
    const bytes = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
}

const toPublicUser = (user) => {
    const copy = { ...user };
    delete copy.passwordHash;
    return copy;
};

const readUsers = () => readJSON(USERS_KEY, []);

// Browser-only throttle used when there is no server. It slows casual guessing but a determined
// person can clear it, so the real protection is rate limiting on the API (see docs/BACKEND.md).
function assertNotLocked(email) {
    const record = readJSON(ATTEMPTS_KEY, {})[email];
    if (record?.lockUntil && record.lockUntil > Date.now()) {
        const minutes = Math.ceil((record.lockUntil - Date.now()) / 60000);
        throw new Error(`Too many failed attempts. Try again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`);
    }
}

function recordFailure(email) {
    const all = readJSON(ATTEMPTS_KEY, {});
    const count = (all[email]?.lockUntil && all[email].lockUntil < Date.now() ? 0 : all[email]?.count ?? 0) + 1;
    all[email] = count >= MAX_ATTEMPTS ? { count: 0, lockUntil: Date.now() + LOCK_MS } : { count };
    writeJSON(ATTEMPTS_KEY, all);
}

function clearFailures(email) {
    const all = readJSON(ATTEMPTS_KEY, {});
    delete all[email];
    writeJSON(ATTEMPTS_KEY, all);
}

export function getSessionUser() {
    if (API_ENABLED) {
        return readJSON(SESSION_KEY, null);
    }
    const id = readJSON(SESSION_KEY, null);
    const user = readUsers().find((entry) => entry.id === id);
    return user ? toPublicUser(user) : null;
}

export async function login(email, password) {
    const address = normalizeEmail(email);

    if (API_ENABLED) {
        const { token, user } = await request("/auth/login", { method: "POST", body: { email: address, password } });
        setToken(token);
        writeJSON(SESSION_KEY, user);
        return user;
    }

    assertNotLocked(address);
    const passwordHash = await hashPassword(password);
    const match = readUsers().find((entry) => entry.email === address && entry.passwordHash === passwordHash);
    if (!match) {
        recordFailure(address);
        throw new Error("Email or password is incorrect.");
    }
    clearFailures(address);
    writeJSON(SESSION_KEY, match.id);
    return toPublicUser(match);
}

export async function register({ role, name, email, password, shopName, whatsapp, tpin }) {
    const address = normalizeEmail(email);

    if (API_ENABLED) {
        const { token, user } = await request("/auth/register", {
            method: "POST",
            body: { role, name, email: address, password, shopName, whatsapp, tpin },
        });
        setToken(token);
        writeJSON(SESSION_KEY, user);
        return user;
    }

    const users = readUsers();
    if (users.some((entry) => entry.email === address)) {
        throw new Error("An account with that email already exists.");
    }
    if (role === "seller" && users.some((entry) => entry.role === "seller" && slugify(entry.shopName) === slugify(shopName))) {
        throw new Error("A shop with that name already exists. Choose a different name.");
    }

    // The TPIN is only sent to the server. It is never kept in the browser.
    const user = {
        id: crypto.randomUUID(),
        role,
        name: name?.trim() || shopName?.trim() || "",
        email: address,
        shopName: role === "seller" ? shopName.trim() : undefined,
        passwordHash: await hashPassword(password),
    };
    writeJSON(USERS_KEY, [...users, user]);
    writeJSON(SESSION_KEY, user.id);
    return toPublicUser(user);
}

const EDITABLE_FIELDS = ["name", "preferences"];

export async function updateUser(id, patch) {
    if (API_ENABLED) {
        const user = await request("/users/me", { method: "PATCH", body: patch });
        writeJSON(SESSION_KEY, user);
        return user;
    }

    const users = readUsers();
    const index = users.findIndex((entry) => entry.id === id);
    if (index === -1) {
        throw new Error("Account not found.");
    }
    const safePatch = Object.fromEntries(Object.entries(patch).filter(([key]) => EDITABLE_FIELDS.includes(key)));
    users[index] = { ...users[index], ...safePatch };
    writeJSON(USERS_KEY, users);
    return toPublicUser(users[index]);
}

export async function changePassword(id, currentPassword, newPassword) {
    if (API_ENABLED) {
        await request("/users/me/password", { method: "PUT", body: { currentPassword, newPassword } });
        return;
    }

    const users = readUsers();
    const index = users.findIndex((entry) => entry.id === id);
    if (index === -1) {
        throw new Error("Account not found.");
    }
    if (users[index].passwordHash !== (await hashPassword(currentPassword))) {
        throw new Error("Your current password is incorrect.");
    }
    users[index] = { ...users[index], passwordHash: await hashPassword(newPassword) };
    writeJSON(USERS_KEY, users);
}

export async function deleteAccount(id) {
    if (API_ENABLED) {
        await request("/users/me", { method: "DELETE" });
    } else {
        writeJSON(USERS_KEY, readUsers().filter((entry) => entry.id !== id));
    }
    logout();
}

const needsServer = () => {
    throw new Error("This needs the OpenMarket server. Contact support for help with your account.");
};

export async function requestPasswordReset(email) {
    if (!API_ENABLED) needsServer();
    await request("/auth/forgot-password", { method: "POST", body: { email: normalizeEmail(email) } });
}

export async function resetPassword(token, password) {
    if (!API_ENABLED) needsServer();
    await request("/auth/reset-password", { method: "POST", body: { token, password } });
}

export async function verifyEmail(token) {
    if (!API_ENABLED) needsServer();
    await request("/auth/verify-email", { method: "POST", body: { token } });
}

export async function resendVerification() {
    if (!API_ENABLED) needsServer();
    await request("/auth/resend-verification", { method: "POST" });
}

export function logout() {
    removeKey(SESSION_KEY);
    clearToken();
}
