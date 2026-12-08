import { beforeEach, describe, expect, it } from "vitest";
import { changePassword, deleteAccount, getSessionUser, login, logout, register, updateUser } from "../services/auth";

const seller = { role: "seller", name: "", email: "Shop@Example.com", password: "password123", shopName: "Kabwe Crafts", tpin: "1234567890" };

beforeEach(() => {
    localStorage.clear();
});

describe("local auth service", () => {
    it("registers, signs in and never exposes or stores sensitive data", async () => {
        const user = await register(seller);
        expect(user.email).toBe("shop@example.com");
        expect(user.passwordHash).toBeUndefined();
        expect(getSessionUser().id).toBe(user.id);

        const stored = localStorage.getItem("om_users");
        expect(stored).not.toContain("password123");
        expect(stored).not.toContain("1234567890");
    });

    it("rejects duplicate emails and duplicate shop names", async () => {
        await register(seller);
        await expect(register({ ...seller })).rejects.toThrow(/already exists/);
        await expect(register({ ...seller, email: "other@example.com", shopName: "kabwe  crafts" })).rejects.toThrow(/shop with that name/);
    });

    it("logs in with the right password and rejects a wrong one", async () => {
        await register(seller);
        logout();
        expect(getSessionUser()).toBeNull();
        await expect(login("shop@example.com", "wrongpass1")).rejects.toThrow(/incorrect/);
        const user = await login(" SHOP@example.com ", "password123");
        expect(user.shopName).toBe("Kabwe Crafts");
    });

    it("locks sign-in after five failed attempts", async () => {
        await register(seller);
        logout();
        for (let attempt = 0; attempt < 5; attempt += 1) {
            await expect(login("shop@example.com", "wrongpass1")).rejects.toThrow(/incorrect/);
        }
        await expect(login("shop@example.com", "password123")).rejects.toThrow(/Too many failed attempts/);
    });

    it("only lets users edit their name and preferences", async () => {
        const user = await register(seller);
        const updated = await updateUser(user.id, { name: "Ann", preferences: ["Fashion"], role: "admin", email: "x@y.com" });
        expect(updated.name).toBe("Ann");
        expect(updated.preferences).toEqual(["Fashion"]);
        expect(updated.role).toBe("seller");
        expect(updated.email).toBe("shop@example.com");
    });

    it("changes a password only when the current one is correct", async () => {
        const user = await register(seller);
        await expect(changePassword(user.id, "nottheone1", "newpass123")).rejects.toThrow(/incorrect/);
        await changePassword(user.id, "password123", "newpass123");
        logout();
        await expect(login("shop@example.com", "password123")).rejects.toThrow();
        await expect(login("shop@example.com", "newpass123")).resolves.toBeTruthy();
    });

    it("deletes an account and signs out", async () => {
        const user = await register(seller);
        await deleteAccount(user.id);
        expect(getSessionUser()).toBeNull();
        await expect(login("shop@example.com", "password123")).rejects.toThrow();
    });
});
