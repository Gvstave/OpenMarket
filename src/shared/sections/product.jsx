import { useState } from "react";
import ProductCard from "../ui/product-card";
import Button from "../ui/button";
import EmptyState from "../ui/empty-state";
import { useCatalog } from "../../context/catalog-context";

const PAGE_SIZE = 8;

export default function Product() {
    const { products } = useCatalog();
    const [visible, setVisible] = useState(PAGE_SIZE);

    if (products.length === 0) {
        return (
            <EmptyState
                icon="storefront"
                title="No products listed yet"
                message="Sellers are setting up their shops. Open yours and be the first to list something."
            >
                <Button to="/sign-up">Open a shop</Button>
                <Button to="/wanted" variant="outline">See the wanted board</Button>
            </EmptyState>
        );
    }

    return (
        <section>
            <h2 className="mb-5 text-2xl font-bold text-primary">All products</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {products.slice(0, visible).map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
            {visible < products.length && (
                <div className="mt-10 flex justify-center">
                    <Button variant="outline" onClick={() => setVisible((current) => current + PAGE_SIZE)}>
                        Show more
                    </Button>
                </div>
            )}
        </section>
    )
}
