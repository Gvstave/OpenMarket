import { Link } from "react-router-dom";

const classes =
    "relative flex h-10 w-10 items-center justify-center rounded-lg text-primary transition-colors hover:bg-slate-100";

const IconButton = ({ icon, to, label, onClick, className = "", children }) => {
    const content = (
        <>
            <span aria-hidden="true" className="material-symbols-outlined">{icon}</span>
            {children}
        </>
    );

    if (to) {
        return (
            <Link to={to} aria-label={label} className={`${classes} ${className}`}>
                {content}
            </Link>
        );
    }

    return (
        <button type="button" aria-label={label} onClick={onClick} className={`${classes} ${className}`}>
            {content}
        </button>
    );
};

export default IconButton;
