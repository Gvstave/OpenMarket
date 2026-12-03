import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Aside from '../features/search/aside';
import ProductCard from '../shared/ui/product-card';
import { productsList } from '../utils/products_list';
import Search from '../shared/ui/search';
import ResultsHeader from '../features/search/results-header';

export default function SearchResults() {
    const [searchParams, setSearchParams] = useSearchParams();
    const queryParam = searchParams.get('q') ?? '';
    const normalizedQuery = queryParam.trim().toLowerCase();
    const maxAvailablePrice = Math.ceil(Math.max(...productsList.map((product) => Number(product.price) || 0)));
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedSellers, setSelectedSellers] = useState([]);
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(maxAvailablePrice);
    const [sortBy, setSortBy] = useState("match");
    const categories = useMemo(() => [...new Set(productsList.map((product) => product.category).filter(Boolean))]
        .map((name) => ({ name, count: productsList.filter((product) => product.category === name).length })), []);
    const sellers = useMemo(() => [...new Set(productsList.map((product) => product.soldBy).filter(Boolean))]
        .map((name) => ({ name, count: productsList.filter((product) => product.soldBy === name).length })), []);

    const filteredProducts = useMemo(() => {
        const matches = productsList.filter((product) => {
            const name = product.name?.toLowerCase() ?? '';
            const category = product.category?.toLowerCase() ?? '';
            const soldBy = product.soldBy?.toLowerCase() ?? '';

            return (
                (!normalizedQuery || name.includes(normalizedQuery) || category.includes(normalizedQuery) || soldBy.includes(normalizedQuery)) &&
                (!selectedCategories.length || selectedCategories.includes(product.category)) &&
                (!selectedSellers.length || selectedSellers.includes(product.soldBy)) &&
                Number(product.price) >= minPrice &&
                Number(product.price) <= maxPrice
            );
        });

        if (sortBy === "price-low") {
            return matches.sort((left, right) => left.price - right.price);
        }
        if (sortBy === "price-high") {
            return matches.sort((left, right) => right.price - left.price);
        }
        if (sortBy === "rating") {
            return matches.sort((left, right) => right.rating - left.rating);
        }
        return matches;
    }, [normalizedQuery, selectedCategories, selectedSellers, minPrice, maxPrice, sortBy]);

    const updateQuery = (value) => {
        setSearchParams((currentParams) => {
            const nextParams = new URLSearchParams(currentParams);
            if (value.trim()) {
                nextParams.set("q", value);
            } else {
                nextParams.delete("q");
            }
            return nextParams;
        }, { replace: true });
    };

    const toggleFilter = (value, setSelectedValues) => {
        setSelectedValues((currentValues) => currentValues.includes(value)
            ? currentValues.filter((item) => item !== value)
            : [...currentValues, value]
        );
    };

    return (
        <div className="text-primary antialiased min-h-screen flex flex-col justify-between">
            <main className="flex flex-col lg:flex-row gap-8 grow w-full max-w-360 mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Aside
                    categories={categories}
                    selectedCategories={selectedCategories}
                    onCategoryChange={(category) => toggleFilter(category, setSelectedCategories)}
                    sellers={sellers}
                    selectedSellers={selectedSellers}
                    onSellerChange={(seller) => toggleFilter(seller, setSelectedSellers)}
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    onMinPriceChange={(value) => setMinPrice(Math.min(value, maxPrice))}
                    onMaxPriceChange={(value) => setMaxPrice(Math.min(maxAvailablePrice, Math.max(value, minPrice)))}
                    maxAvailablePrice={maxAvailablePrice}
                />
                <section className="min-w-0 flex-1">
                    <Search
                        className="sticky top-0 mb-6 py-2 md:hidden"
                        value={queryParam}
                        onChange={(event) => updateQuery(event.target.value)}
                    />
                    <ResultsHeader
                        results={queryParam || "all products"}
                        count={filteredProducts.length}
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                    />
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredProducts.length === 0 ? (
                            <p className="col-span-full py-12 text-center text-secondary">No products match these filters.</p>
                        ) : (
                            filteredProducts.map((product) => (
                                <ProductCard key={product.id} {...product} image={product.images?.[0]} />
                            ))
                        )}
                    </div>
                </section>
            </main>
        </div>
    )
}

