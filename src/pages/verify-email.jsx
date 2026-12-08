import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import LoginHeader from "../shared/ui/login-header";
import Button from "../shared/ui/button";
import { verifyEmail } from "../services/auth";
import { usePageMeta } from "../lib/use-page-meta";

export default function VerifyEmail() {
    usePageMeta("Confirm your email");
    const [params] = useSearchParams();
    const token = params.get("token");
    const [result, setResult] = useState({ state: "working", message: "" });

    useEffect(() => {
        if (!token) return undefined;
        let cancelled = false;
        verifyEmail(token)
            .then(() => !cancelled && setResult({ state: "ok", message: "" }))
            .catch((error) => !cancelled && setResult({ state: "error", message: error.message }));
        return () => {
            cancelled = true;
        };
    }, [token]);

    const state = token ? result.state : "missing";

    return (
        <div className="flex min-h-screen flex-col bg-background-light">
            <LoginHeader />
            <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-10">
                <h1 className="text-3xl font-bold text-primary">Confirm your email</h1>
                {state === "working" && <p className="text-secondary">Checking your link...</p>}
                {state === "ok" && (
                    <>
                        <p className="rounded-lg bg-green-50 p-4 text-sm text-green-900">Your email address is confirmed.</p>
                        <Button to="/" size="lg">Continue to OpenMarket</Button>
                    </>
                )}
                {state === "error" && (
                    <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-900">
                        {result.message || "This link is not valid or has expired."} Sign in and ask for a new email from the banner at the top of the page.
                    </p>
                )}
                {state === "missing" && (
                    <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
                        This link is missing its code. Open the link from your email again, or <Link to="/login" className="font-semibold underline">sign in</Link> to ask for a new one.
                    </p>
                )}
            </main>
        </div>
    );
}
