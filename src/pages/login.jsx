import { Navigate } from "react-router-dom";
import LoginHeader from "../shared/ui/login-header";
import LoginContents from "../shared/sections/login-contents";
import { useAuth } from "../context/auth-context";
import { usePageMeta } from "../lib/use-page-meta";

export default function Login() {
    usePageMeta("Sign in");
    const { user } = useAuth();

    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="flex min-h-screen w-full flex-col">
            <LoginHeader />
            <LoginContents />
        </div>
    )
}
