import { Link } from "react-router-dom";

const PillButton = ({ name, bgColor, textColor, icon }) => {
    return (
        <Link
            to={`/search?category=${encodeURIComponent(name)}`}
            className="flex h-10 items-center gap-2 rounded-full border border-border bg-white pl-2 pr-5 transition-colors hover:border-primary-background"
        >
            <span className={`flex h-6 w-6 items-center justify-center rounded-full ${bgColor} ${textColor}`}>
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">{icon}</span>
            </span>
            <span className="whitespace-nowrap text-sm font-medium text-primary">{name}</span>
        </Link>
    )
}

export default PillButton;
