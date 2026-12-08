import PriceRange from "../../shared/ui/price-range"

const FilterList = ({ title, items, selected, onSelect, allLabel }) => (
    <div>
        <h3 className="mb-3 font-semibold text-primary">{title}</h3>
        <ul className="space-y-1 text-sm">
            <li>
                <button
                    type="button"
                    onClick={() => onSelect("")}
                    className={`w-full rounded px-2 py-1 text-left ${!selected ? "bg-primary-background/10 font-medium text-primary-background" : "text-secondary hover:text-primary"}`}
                >
                    {allLabel}
                </button>
            </li>
            {items.map(({ name, count }) => (
                <li key={name}>
                    <button
                        type="button"
                        onClick={() => onSelect(name)}
                        className={`flex w-full justify-between rounded px-2 py-1 text-left ${selected === name ? "bg-primary-background/10 font-medium text-primary-background" : "text-secondary hover:text-primary"}`}
                    >
                        <span>{name}</span>
                        <span>{count}</span>
                    </button>
                </li>
            ))}
        </ul>
    </div>
)

export default function Aside({ categories, sellers, filters, onChange, onClear, hasFilters }) {
    return (
        <aside className="w-full space-y-6 lg:sticky lg:top-24 lg:w-60 lg:shrink-0">
            <FilterList title="Category" items={categories} selected={filters.category} onSelect={(value) => onChange("category", value)} allLabel="All categories" />
            <div className="border-t border-border pt-6">
                <FilterList title="Seller" items={sellers} selected={filters.seller} onSelect={(value) => onChange("seller", value)} allLabel="All sellers" />
            </div>
            <div className="border-t border-border pt-6">
                <PriceRange min={filters.min} max={filters.max} onChange={onChange} />
            </div>
            {hasFilters && (
                <button type="button" onClick={onClear} className="text-sm font-medium text-primary-background hover:underline">
                    Clear all filters
                </button>
            )}
        </aside>
    )
}
