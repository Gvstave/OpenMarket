import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../ui/button";
import Input from "../ui/input";
import { useAuth } from "../../context/auth-context";

export default function LoginContents() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            await login(email, password);
            navigate(location.state?.from ?? "/", { replace: true });
        } catch (loginError) {
            setError(loginError.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="flex flex-1 flex-col lg:flex-row">
            <div className="relative hidden items-end bg-primary lg:flex lg:w-1/2">
                <div className="relative z-10 max-w-lg p-12 text-white">
                    <p className="text-3xl font-bold leading-tight">Buy and sell in one place.</p>
                    <p className="mt-3 text-lg text-white/85">
                        Sign in to keep your cart, leave reviews and manage your shop.
                    </p>
                </div>
            </div>
            <div className="flex flex-1 items-center justify-center bg-white p-6 sm:p-12">
                <div className="flex w-full max-w-sm flex-col gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-primary">Sign in</h1>
                        <p className="mt-1 text-secondary">Enter your email and password.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <Input label="Email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                        <Input label="Password" password autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
                        <Link className="-mt-2 self-end text-sm font-medium text-primary-background hover:underline" to="/forgot-password">Forgot password?</Link>
                        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                        <Button type="submit" size="lg" disabled={submitting} className="mt-2 w-full">
                            {submitting ? "Signing in..." : "Sign in"}
                        </Button>
                    </form>
                    <p className="text-sm text-secondary">
                        No account yet?{" "}
                        <Link className="font-semibold text-primary-background hover:underline" to="/sign-up">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
