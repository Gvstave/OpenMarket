const Card = ({ isSelected, onClick, icon, participant, description }) => {
    return (
        <button
            type="button"
            aria-pressed={isSelected}
            onClick={onClick}
            className={`flex items-center gap-4 rounded-lg border-2 bg-white p-5 text-left transition-colors ${
                isSelected ? "border-primary-background bg-primary-background/5" : "border-border hover:border-primary-background"
            }`}
        >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary-background/10 text-primary-background">
                <span aria-hidden="true" className="material-symbols-outlined">{icon}</span>
            </span>
            <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold text-primary">{participant}</p>
                <p className="text-sm text-secondary">{description}</p>
            </div>
            {isSelected && <span aria-hidden="true" className="material-symbols-outlined text-primary-background">check_circle</span>}
        </button>
    );
};

export default Card;
