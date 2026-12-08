import { useState } from "react";
import { Link } from "react-router-dom";
import LoginHeader from "../shared/ui/login-header";
import Button from "../shared/ui/button";
import Input from "../shared/ui/input";
import { API_ENABLED } from "../services/api";
import { requestPasswordReset } from "../services/auth";
import { usePageMeta } from "../lib/use-page-meta";
import { SUPPORT_EMAIL } from "../utils/contact_info";

export default function ForgotPassword() {
    usePageMeta("Reset your password");
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setBusy(true);
        try {
            await requestPasswordReset(email);
            setSent(true);
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-background-light">
            <LoginHeader />
            <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-10">
                <h1 className="text-3xl font-bold text-primary">Reset your password</h1>
                {sent ? (
                    <p className="rounded-lg bg-green-50 p-4 text-sm text-green-900">
                        If an account exists for {email}, we have sent an email with a link to choose a new password.
                    </p>
                ) : API_ENABLED ? (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <p className="text-secondary">Enter your email and we will send you a link to choose a new password.</p>
                        <Input label="Email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                        <Button type="submit" size="lg" disabled={busy}>{busy ? "Sending..." : "Send reset link"}</Button>
                    </form>
                ) : (
                    <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
                        Resetting a password by email is not switched on yet. Contact us at {SUPPORT_EMAIL} and we will help you get back in.
                    </p>
                )}
                <Link to="/login" className="text-sm font-semibold text-primary-background hover:underline">Back to sign in</Link>
            </main>
        </div>
    );
}
