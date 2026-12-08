import ProductCard from "../ui/product-card";
import { useCatalog } from "../../context/catalog-context";
import { getRelatedProducts } from "../../utils/product_selectors";

export default function RelatedProducts({ product }) {
    const { products } = useCatalog();
    const related = getRelatedProducts(products, product, 4);

    if (!related.length) {
        return null;
    }

    return (
        <section>
            <h2 className="mb-5 text-2xl font-bold text-primary">Related products</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {related.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
        </section>
    )
}
