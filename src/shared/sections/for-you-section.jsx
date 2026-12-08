import ProductCard from "../ui/product-card";
import { useAuth } from "../../context/auth-context";
import { useCatalog } from "../../context/catalog-context";

// Shown to buyers who picked categories during profile setup.
export default function ForYouSection() {
    const { user } = useAuth();
    const { products } = useCatalog();
    const preferences = user?.preferences ?? [];

    if (!preferences.length) {
        return null;
    }

    const picks = products.filter((product) => preferences.includes(product.category)).slice(0, 4);

    if (!picks.length) {
        return null;
    }

    return (
        <section>
            <div className="mb-5">
                <h2 className="text-2xl font-bold text-primary">Picked for you</h2>
                <p className="mt-1 text-sm text-secondary">Based on the categories you chose: {preferences.join(", ")}.</p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {picks.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}
