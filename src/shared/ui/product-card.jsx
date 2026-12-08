import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Badge from "./badge";
import Button from "./button";
import SmartImage from "./smart-image";
import { useCart } from "../../context/cart-context";
import { discountPercent, formatPrice, slugify } from "../../utils/format";

const ProductCard = ({ product }) => {
    const { addItem } = useCart();
    const { id, slug, name, category, price, originalPrice, rating, images, badge, soldBy, stock } = product;

    const soldOut = stock === 0;
    const discount = discountPercent(price, originalPrice);
    const productLink = `/product/${slug}`;

    const handleAdd = () => {
        addItem(id);
        toast.success(`${name} added to cart`);
    };

    return (
        <div className="flex flex-col">
            <Link to={productLink} className="relative block aspect-square overflow-hidden rounded-lg bg-slate-100">
                {soldOut ? <Badge tone="neutral">Sold out</Badge> : discount ? <Badge>-{discount}%</Badge> : badge ? <Badge tone="neutral">{badge}</Badge> : null}
                <SmartImage src={images?.[0]} alt={name} className={`h-full w-full object-cover ${soldOut ? "opacity-60" : ""}`} />
            </Link>

            <div className="mt-3 flex flex-1 flex-col">
                <div className="flex items-center justify-between text-xs text-secondary">
                    <span>{category}</span>
                    {rating ? (
                        <span className="flex items-center gap-0.5 font-medium text-primary">
                            <span className="material-symbols-outlined icon-fill text-[14px] text-amber-400" aria-hidden="true">star</span>
                            {rating.toFixed(1)}
                        </span>
                    ) : null}
                </div>

                <Link to={productLink} className="mt-1 line-clamp-2 font-semibold text-primary hover:text-primary-background">
                    {name}
                </Link>

                <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-primary">{formatPrice(price)}</span>
                    {discount ? (
                        <span className="text-sm text-secondary line-through">{formatPrice(originalPrice)}</span>
                    ) : null}
                </div>

                <p className="mt-1 text-xs text-secondary">
                    Sold by{" "}
                    <Link to={`/seller-profile/${slugify(soldBy)}`} className="font-medium text-primary-background hover:underline">
                        {soldBy}
                    </Link>
                </p>

                <Button variant="secondary" size="sm" className="mt-3 w-full" onClick={handleAdd} disabled={soldOut}>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add_shopping_cart</span>
                    {soldOut ? "Sold out" : "Add to cart"}
                </Button>
            </div>
        </div>
    );
};

export default ProductCard;
