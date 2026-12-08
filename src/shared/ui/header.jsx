import { useState } from "react";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import Logo from "./logo";
import Search from "./search";
import IconButton from "./icon-button";
import Button from "./button";
import { useAuth } from "../../context/auth-context";
import { useCart } from "../../context/cart-context";
import { getInitials } from "../../utils/format";

const NAVIGATION_LINKS = [
    { name: "Home", path: "/" },
    { name: "Deals", path: "/deals" },
    { name: "Wanted", path: "/wanted" },
    { name: "Sell", path: "/sell" },
    { name: "Help", path: "/help-center" },
];

const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${isActive ? "text-primary-background" : "text-primary hover:text-primary-background"}`;

const Header = () => {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const { user, logout } = useAuth();
    const { count } = useCart();
    const [draft, setDraft] = useState(null);

    // Show what the user is typing; otherwise mirror the current search in the URL.
    const query = draft ?? params.get("q") ?? "";

    const handleSearch = (value) => {
        const trimmed = value.trim();
        setDraft(null);
        navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
    };

    const search = (
        <Search value={query} onChange={(event) => setDraft(event.target.value)} onSubmit={handleSearch} />
    );

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-white">
            <div className="mx-auto flex h-16 max-w-360 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                <Logo />
                <div className="hidden max-w-2xl flex-1 md:block">{search}</div>
                <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                    <nav className="mr-2 hidden items-center gap-6 lg:flex">
                        {NAVIGATION_LINKS.map((link) => (
                            <NavLink key={link.path} to={link.path} end={link.path === "/"} className={navLinkClass}>
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>
                    <IconButton icon="shopping_cart" to="/cart" label={`Cart, ${count} items`}>
                        {count > 0 && (
                            <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-background px-1 text-[10px] font-bold text-white">
                                {count > 99 ? "99+" : count}
                            </span>
                        )}
                    </IconButton>
                    {user ? (
                        <details className="relative">
                            <summary
                                className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full bg-primary-background text-sm font-semibold text-white"
                                aria-label="Account menu"
                            >
                                {getInitials(user.name || user.shopName || user.email) || "U"}
                            </summary>
                            <div className="absolute right-0 mt-2 w-56 rounded-lg border border-border bg-white p-2 shadow-lg">
                                <p className="truncate px-3 py-2 text-sm font-medium text-primary">
                                    {user.name || user.shopName}
                                    <span className="block truncate text-xs font-normal text-secondary">{user.email}</span>
                                </p>
                                <Button to="/account" variant="secondary" size="sm" className="mb-1 w-full justify-start">
                                    My account
                                </Button>
                                {user.role === "seller" && (
                                    <Button to="/sell" variant="secondary" size="sm" className="mb-1 w-full justify-start">
                                        My shop
                                    </Button>
                                )}
                                <Button variant="danger" size="sm" className="w-full justify-start" onClick={() => { logout(); navigate("/"); }}>
                                    Sign out
                                </Button>
                            </div>
                        </details>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Button to="/login" variant="outline" size="sm">Sign in</Button>
                            <Button to="/sign-up" size="sm" className="hidden sm:inline-flex">Sign up</Button>
                        </div>
                    )}
                </div>
            </div>
            <div className="border-t border-border px-4 py-2 lg:hidden">
                <div className="mb-2 md:hidden">{search}</div>
                <nav className="flex gap-5 overflow-x-auto scrollbar-hide">
                    {NAVIGATION_LINKS.map((link) => (
                        <NavLink key={link.path} to={link.path} end={link.path === "/"} className={navLinkClass}>
                            {link.name}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    )
}

export default Header;
