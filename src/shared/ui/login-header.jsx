import Logo from "./logo";
import { Link } from "react-router-dom";

const LoginHeader = () => {
    return (
        <header className="sticky top-0 z-10 flex w-full items-center justify-between border-b border-border bg-white px-6 py-4">
            <Logo />
            <nav className="flex items-center gap-6 text-primary">
                <Link className="text-sm font-medium transition-colors hover:text-primary-background" to="/">Home</Link>
                <Link className="text-sm font-medium transition-colors hover:text-primary-background" to="/help-center">Help</Link>
            </nav>
        </header>
    )
}

export default LoginHeader;
