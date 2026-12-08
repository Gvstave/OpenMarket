import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Aside from "../features/search/aside";
import ResultsHeader from "../features/search/results-header";
import ProductCard from "../shared/ui/product-card";
import Button from "../shared/ui/button";
import { useCatalog } from "../context/catalog-context";
import { countBy, filterProducts, matchesQuery, sortProducts } from "../utils/product_filters";
import { usePageMeta } from "../lib/use-page-meta";

const FILTER_KEYS = ["category", "seller", "min", "max"];

export default function SearchResults() {
    usePageMeta("Browse products");
    const { products } = useCatalog();
    const [params, setParams] = useSearchParams();

    const q = params.get("q") ?? "";
    const sort = params.get("sort") ?? "relevance";
    const category = params.get("category") ?? "";
    const seller = params.get("seller") ?? "";
    const min = params.get("min") ?? "";
    const max = params.get("max") ?? "";
    const filters = { category, seller, min, max };
    const hasFilters = FILTER_KEYS.some((key) => filters[key] !== "");

    const setParam = (key, value) => {
        const next = new URLSearchParams(params);
        if (value) {
            next.set(key, value);
        } else {
            next.delete(key);
        }
        setParams(next, { replace: true });
    };

    const clearFilters = () => {
        const next = new URLSearchParams(params);
        FILTER_KEYS.forEach((key) => next.delete(key));
        setParams(next, { replace: true });
    };

    const results = useMemo(
        () => sortProducts(filterProducts(products, { q, category, seller, min, max }), sort, q),
        [products, q, category, seller, min, max, sort]
    );

    // Facet counts ignore the facet's own filter so people can switch between options.
    const matchingQuery = useMemo(() => products.filter((product) => matchesQuery(product, q)), [products, q]);
    const categories = useMemo(
        () => countBy(matchingQuery.filter((product) => !seller || product.soldBy === seller), "category"),
        [matchingQuery, seller]
    );
    const sellers = useMemo(
        () => countBy(matchingQuery.filter((product) => !category || product.category === category), "soldBy"),
        [matchingQuery, category]
    );

    const title = q ? `Results for "${q}"` : category || "All products";

    return (
        <div className="mx-auto flex w-full max-w-360 flex-col gap-8 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
            <Aside
                categories={categories}
                sellers={sellers}
                filters={filters}
                onChange={setParam}
                onClear={clearFilters}
                hasFilters={hasFilters}
            />
            <section className="min-w-0 flex-1">
                <ResultsHeader title={title} count={results.length} sort={sort} onSortChange={(value) => setParam("sort", value === "relevance" ? "" : value)} />
                {results.length === 0 ? (
                    <div className="rounded-lg border border-border bg-white px-6 py-16 text-center">
                        <p className="font-semibold text-primary">No products match your search.</p>
                        <p className="mt-1 text-sm text-secondary">Try a different word or remove some filters.</p>
                        <Button to="/search" variant="outline" className="mt-5">Show all products</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
                        {results.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}
