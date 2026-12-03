import PriceRange from "../../shared/ui/price-range"

export default function Aside({
    categories,
    selectedCategories,
    onCategoryChange,
    sellers,
    selectedSellers,
    onSellerChange,
    minPrice,
    maxPrice,
    onMinPriceChange,
    onMaxPriceChange,
    maxAvailablePrice
}) {
    return (
        <aside className="w-full space-y-6 lg:sticky lg:top-22 lg:w-60">
            <div className="grid gap-6 sm:grid-cols-2 lg:block lg:space-y-8">
                <div>
                    <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                        Categories
                    </h3>
                    <div className="space-y-2 text-sm text-slate-600">
                        {categories.map(({ name, count }) => (
                            <label key={name} className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={selectedCategories.includes(name)}
                                    onChange={() => onCategoryChange(name)}
                                    className="size-4 rounded border-slate-300 text-primary-background focus:ring-primary-background"
                                />
                                <span>{name} ({count})</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div className="pt-6 border-t border-border">
                    <h3 className="font-bold text-primary mb-4">Seller</h3>
                    <div className="space-y-3">
                        {sellers.map(({ name, count }) => (
                            <label key={name} className="flex items-center gap-3 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    checked={selectedSellers.includes(name)}
                                    onChange={() => onSellerChange(name)}
                                    className="size-4 rounded border-slate-300 text-primary-background focus:ring-primary-background bg-slate-50"
                                />
                                <span className="text-sm text-slate-600 group-hover:text-primary-background">{name} ({count})</span>
                            </label>
                        ))}
                    </div>
                </div>
                <PriceRange
                    min={minPrice}
                    max={maxPrice}
                    maxAvailablePrice={maxAvailablePrice}
                    onMinChange={onMinPriceChange}
                    onMaxChange={onMaxPriceChange}
                />
            </div>
        </aside>
    )
}
