import MakerCard from "../ui/maker-card";
import { useCatalog } from "../../context/catalog-context";
import { getTopMakers } from "../../utils/top_makers";

export default function TopMakersSection() {
    const { products, sellers } = useCatalog();
    const makers = getTopMakers(sellers, products, 3);

    if (!makers.length) {
        return null;
    }

    return (
        <section>
            <div className="mb-5">
                <h2 className="text-2xl font-bold text-primary">Top sellers</h2>
                <p className="mt-1 text-sm text-secondary">Shops ranked by the number of reviews on their products.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {makers.map((maker) => (
                    <MakerCard
                        key={maker.slug}
                        slug={maker.slug}
                        name={maker.name}
                        rating={maker.rating}
                        itemCount={maker.itemCount}
                        images={maker.images}
                    />
                ))}
            </div>
        </section>
    )
}
