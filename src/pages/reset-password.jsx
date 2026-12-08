import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import LoginHeader from "../shared/ui/login-header";
import Button from "../shared/ui/button";
import Input from "../shared/ui/input";
import { resetPassword } from "../services/auth";
import { usePageMeta } from "../lib/use-page-meta";
import { validatePassword } from "../utils/validators";

export default function ResetPassword() {
    usePageMeta("Choose a new password");
    const [params] = useSearchParams();
    const token = params.get("token");
    const [password, setPassword] = useState("");
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        const problem = validatePassword(password);
        if (problem) {
            setError(problem);
            return;
        }
        setBusy(true);
        try {
            await resetPassword(token, password);
            setDone(true);
        } catch (resetError) {
            setError(resetError.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-background-light">
            <LoginHeader />
            <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-10">
                <h1 className="text-3xl font-bold text-primary">Choose a new password</h1>
                {!token ? (
                    <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
                        This link is missing its code. Open the link from your email again, or <Link to="/forgot-password" className="font-semibold underline">ask for a new one</Link>.
                    </p>
                ) : done ? (
                    <>
                        <p className="rounded-lg bg-green-50 p-4 text-sm text-green-900">Your password was changed.</p>
                        <Button to="/login" size="lg">Sign in</Button>
                    </>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <Input label="New password" password autoComplete="new-password" hint="(8+ characters, letters and a number)" value={password} onChange={(event) => setPassword(event.target.value)} required />
                        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                        <Button type="submit" size="lg" disabled={busy}>{busy ? "Saving..." : "Change password"}</Button>
                    </form>
                )}
            </main>
        </div>
    );
}
