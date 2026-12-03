import Logo from "./logo";
import Search from "./search";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { UserButton, useAuth } from "@clerk/react";
import { useCart } from "../use-cart";

const NAVIGATION_LINKS = [
    {
        name: 'Home',
        path: '/'
    },
    {
        name: 'Deals',
        path: '/deals'
    },
    {
        name: 'Sell',
        path: '/sell'
    },
    {
        name: 'Help',
        path: '/help-center'
    }
]

function ClerkAccountAction() {
    const { isLoaded, isSignedIn } = useAuth();

    if (!isLoaded) {
        return <span className="size-8" aria-label="Loading account" role="status" />;
    }

    if (isSignedIn) {
        return <UserButton />;
    }

    return (
        <Link to="/login" aria-label="Log in" className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-slate-200">
            <span className="material-symbols-outlined text-slate-600">person</span>
        </Link>
    );
}

const Header = ({ searchQuery = "", setSearchQuery, onSearch }) => {
    const navigate = useNavigate();
    const { items } = useCart();
    const cartCount = items.reduce((count, item) => count + item.quantity, 0);

    const routeForQuery = (rawQuery) => {
        const trimmedQuery = rawQuery.trim();
        if (!trimmedQuery) {
            navigate('/', { replace: true });
            return;
        }

        navigate(`/community?q=${encodeURIComponent(trimmedQuery)}`, { replace: true });
    };

    const handleChange = (event) => {
        const nextValue = event.target.value;
        if (setSearchQuery) {
            setSearchQuery(nextValue);
        }

        routeForQuery(nextValue);
    };

    const handleSearch = () => {
        if (onSearch) {
            onSearch(searchQuery.trim());
            return;
        }

        routeForQuery(searchQuery);
    };
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm">
            <div className="mx-auto flex h-16 max-w-360 items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
                <Logo />
                <div className="hidden md:flex flex-1 max-w-2xl px-4">
                    <Search onChange={handleChange} value={searchQuery} onSearch={handleSearch} />
                </div>
                <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                    <nav className="hidden lg:flex items-center gap-6 mr-4">
                        {NAVIGATION_LINKS.map((linkItem) => (
                            <NavLink
                                key={linkItem.path}
                                to={linkItem.path}
                                end={linkItem.path === "/"}
                                className={({ isActive }) =>
                                    `transition-colors ${isActive
                                        ? "text-primary-background"
                                        : "text-primary hover:text-primary-background"
                                    }`
                                }
                            >
                                {linkItem.name}
                            </NavLink>
                        ))}
                    </nav>
                    <div className="text-border">
                        |
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            to="/cart"
                            aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
                            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-primary transition-colors hover:bg-slate-100"
                        >
                            <span className="material-symbols-outlined">shopping_cart</span>
                            {cartCount > 0 && (
                                <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-orange-accent px-1 text-[10px] font-bold text-white">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        {import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim()
                            ? <ClerkAccountAction />
                            : (
                                <Link to="/login" aria-label="Log in" className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-slate-200">
                                    <span className="material-symbols-outlined text-slate-600">person</span>
                                </Link>
                            )}
                    </div>
                </div>
            </div>
            <nav aria-label="Main navigation" className="flex items-center justify-center gap-6 border-t border-slate-100 px-4 py-2 text-sm lg:hidden">
                {NAVIGATION_LINKS.map((linkItem) => (
                    <NavLink
                        key={linkItem.path}
                        to={linkItem.path}
                        end={linkItem.path === "/"}
                        className={({ isActive }) =>
                            `transition-colors ${isActive ? "font-semibold text-primary-background" : "text-primary hover:text-primary-background"}`
                        }
                    >
                        {linkItem.name}
                    </NavLink>
                ))}
            </nav>
        </header>
    )
}

export default Header;
