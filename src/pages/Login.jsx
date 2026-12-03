import LoginHeader from "../shared/ui/login-header"
import LoginContents from "../shared/sections/login-contents"
import AuthSetupNotice from "../shared/auth-setup-notice"

export default function Login() {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <LoginHeader />
            {import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim()
                ? <LoginContents />
                : <AuthSetupNotice />}
        </div>
    )
}

