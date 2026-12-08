import ProductCard from "../ui/product-card";
import { useCatalog } from "../../context/catalog-context";
import { getMostReviewedProducts } from "../../utils/product_selectors";

export default function TrendingProductSection() {
    const { products } = useCatalog();
    const popular = getMostReviewedProducts(products, 4).filter((product) => (product.reviewsSummary?.count ?? 0) > 0);

    if (!popular.length) {
        return null;
    }

    return (
        <section>
            <div className="mb-5">
                <h2 className="text-2xl font-bold text-primary">Most reviewed</h2>
                <p className="mt-1 text-sm text-secondary">The products buyers have reviewed the most.</p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {popular.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}
