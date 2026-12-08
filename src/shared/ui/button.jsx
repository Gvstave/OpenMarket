import { Link } from "react-router-dom";
import clsx from "clsx";

const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-base",
};

const variants = {
    primary: "bg-primary-background text-white hover:bg-primary-background/90",
    dark: "bg-primary text-white hover:bg-primary/90",
    secondary: "bg-slate-100 text-primary hover:bg-slate-200",
    outline: "border border-border bg-white text-primary hover:bg-slate-50",
    light: "bg-white text-primary-background hover:bg-slate-100",
    "outline-light": "border border-white/70 text-white hover:bg-white/10",
    whatsapp: "bg-green-700 text-white hover:bg-green-800",
    danger: "text-red-600 hover:bg-red-50",
};

export default function Button({
    variant = "primary",
    size = "md",
    to,
    type = "button",
    className,
    children,
    ...props
}) {
    const classes = clsx(base, sizes[size], variants[variant], className);

    if (to) {
        return (
            <Link to={to} className={classes} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={classes} {...props}>
            {children}
        </button>
    );
}
