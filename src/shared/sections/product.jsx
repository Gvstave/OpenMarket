import ProductCard from "../ui/product-card"
import { productsList } from "../../utils/products_list"
import { Link } from "react-router-dom";

export default function Product() {
    return (
        <section className="mx-auto py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
                {productsList.map((product) => (
                    <ProductCard key={product.id} image={product.images[0]} {...product} />
                ))}
            </div>
            <div className="mt-16 flex justify-center">
                <Link to="/community" className="inline-flex items-center bg-white border border-border text-primary font-bold text-sm px-10 h-12 rounded-lg hover:bg-slate-50 transition-all shadow-sm font-sans tracking-tight">
                    Load More Deals
                </Link>
            </div>
        </section>
    )
}
