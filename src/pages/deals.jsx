import ProductCard from "../shared/ui/product-card";
import Button from "../shared/ui/button";
import { useCatalog } from "../context/catalog-context";
import { getDealProducts } from "../utils/product_selectors";
import { usePageMeta } from "../lib/use-page-meta";

export default function Deals() {
    usePageMeta("Deals");
    const { products } = useCatalog();
    const deals = getDealProducts(products);

    return (
        <div className="mx-auto w-full max-w-360 px-4 py-8 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-primary">Deals</h1>
            <p className="mt-1 text-secondary">
                {deals.length} {deals.length === 1 ? "product is" : "products are"} priced below the original price. Biggest discounts first.
            </p>
            {deals.length === 0 ? (
                <div className="mt-8 rounded-lg border border-border bg-white px-6 py-16 text-center">
                    <p className="font-semibold text-primary">No deals right now.</p>
                    <Button to="/search" variant="outline" className="mt-5">Browse all products</Button>
                </div>
            ) : (
                <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 xl:grid-cols-5">
                    {deals.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    )
}
