export function readJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

export function writeJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}

export function removeKey(key) {
    try {
        localStorage.removeItem(key);
    } catch {
        // storage unavailable (private mode, blocked); nothing to clean up
    }
}
