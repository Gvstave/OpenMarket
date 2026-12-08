// Returns an error message, or "" when the password is acceptable.
export function validatePassword(password) {
    if (!password || password.length < 8) return "Use at least 8 characters.";
    if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return "Use letters and at least one number.";
    return "";
}
