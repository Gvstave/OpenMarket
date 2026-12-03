const CategoriesCard = ({ label, image, selected, onClick }) => {
    return (
        <button
            type="button"
            className={`group relative block w-full cursor-pointer overflow-hidden rounded-lg text-left transition-all duration-300 hover:shadow-xl ${selected ? "ring-2 ring-primary-background" : "ring-1 ring-border"}`}
            onClick={onClick}
            aria-pressed={selected}
        >
            <div className="bg-cover bg-center flex flex-col gap-3 justify-end p-5 aspect-square" style={{ backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 60%), url("${image}")` }}>
                <p className="text-white text-lg font-bold leading-tight">{label}</p>
            </div>
            {selected && (
                <span className="absolute right-3 top-3 flex size-7 items-center justify-center rounded-full bg-primary-background text-white">
                    <span className="material-symbols-outlined text-sm font-bold">check</span>
                </span>
            )}
        </button>
    )
}

export default CategoriesCard;