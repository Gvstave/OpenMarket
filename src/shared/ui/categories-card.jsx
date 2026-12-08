const CategoriesCard = ({ label, icon, bgColor, textColor, selected, onToggle }) => {
    return (
        <button
            type="button"
            aria-pressed={selected}
            onClick={onToggle}
            className={`relative flex aspect-square flex-col items-center justify-center gap-2 rounded-lg border-2 p-4 transition-colors ${bgColor} ${
                selected ? "border-primary-background" : "border-transparent hover:border-border"
            }`}
        >
            <span className={`material-symbols-outlined text-4xl ${textColor}`} aria-hidden="true">{icon}</span>
            <span className="text-center text-sm font-semibold text-primary">{label}</span>
            {selected && (
                <span className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-primary-background text-white">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">check</span>
                </span>
            )}
        </button>
    )
}

export default CategoriesCard;
