import { createContext, useCallback, useContext, useMemo, useState } from "react";
import * as authService from "../services/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => authService.getSessionUser());

    const login = useCallback(async (email, password) => {
        const signedIn = await authService.login(email, password);
        setUser(signedIn);
        return signedIn;
    }, []);

    const register = useCallback(async (details) => {
        const created = await authService.register(details);
        setUser(created);
        return created;
    }, []);

    const logout = useCallback(() => {
        authService.logout();
        setUser(null);
    }, []);

    const updateProfile = useCallback(
        async (patch) => {
            if (!user) {
                throw new Error("You need to be signed in.");
            }
            const updated = await authService.updateUser(user.id, patch);
            setUser(updated);
            return updated;
        },
        [user]
    );

    const changePassword = useCallback(
        (currentPassword, newPassword) => authService.changePassword(user.id, currentPassword, newPassword),
        [user]
    );

    const deleteAccount = useCallback(async () => {
        await authService.deleteAccount(user.id);
        setUser(null);
    }, [user]);

    const value = useMemo(
        () => ({ user, login, register, logout, updateProfile, changePassword, deleteAccount }),
        [user, login, register, logout, updateProfile, changePassword, deleteAccount]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}
