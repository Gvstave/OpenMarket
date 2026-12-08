import { Link } from "react-router-dom";
import ProductCard from "../ui/product-card";
import { useCatalog } from "../../context/catalog-context";
import { getDealProducts } from "../../utils/product_selectors";

export default function FlashDealsSection() {
    const { products } = useCatalog();
    const deals = getDealProducts(products).slice(0, 4);

    if (!deals.length) {
        return null;
    }

    return (
        <section>
            <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-primary">Deals</h2>
                    <p className="mt-1 text-sm text-secondary">Products priced below their original price.</p>
                </div>
                <Link to="/deals" className="text-sm font-semibold text-primary-background hover:underline">
                    See all deals
                </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {deals.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}
