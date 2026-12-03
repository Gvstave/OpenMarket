import { Link } from "react-router-dom";

export default function AuthSetupNotice() {
    return (
        <main className="mx-auto flex min-h-[50vh] w-full max-w-2xl flex-col items-center justify-center px-6 py-12 text-center">
            <h1 className="text-3xl font-black text-primary">Account access is not configured yet</h1>
            <p className="mt-4 text-secondary">
                Add your Clerk publishable key as <code className="rounded bg-slate-100 px-1 py-0.5 text-primary">VITE_CLERK_PUBLISHABLE_KEY</code> in
                your local <code className="rounded bg-slate-100 px-1 py-0.5 text-primary">.env</code> file, then restart the app.
            </p>
            <Link className="mt-6 font-semibold text-primary-background hover:underline" to="/">
                Return to OpenMarket
            </Link>
        </main>
    );
}
