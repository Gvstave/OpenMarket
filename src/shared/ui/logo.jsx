import { Link } from "react-router-dom";

const Logo = () => {
    return (
        <Link to="/" className="flex items-center gap-2.5" aria-label="OpenMarket home">
            <svg className="size-7 text-primary-background" fill="currentColor" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z"></path>
            </svg>
            <span className="text-xl font-bold tracking-tight text-primary">OpenMarket</span>
        </Link>
    )
}

export default Logo;
