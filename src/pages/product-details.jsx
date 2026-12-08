import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../shared/ui/button";
import SmartImage from "../shared/ui/smart-image";
import StarRating from "../shared/ui/star-rating";
import ReportButton from "../shared/ui/report-button";
import WhatsAppIcon from "../shared/ui/whatsapp-icon";
import RelatedProducts from "../shared/sections/related-products";
import ReviewsSection from "../features/reviews/reviews-section";
import { useWhatsAppOrder } from "../features/orders/use-whatsapp-order";
import NotFound from "./not-found";
import { useAuth } from "../context/auth-context";
import { useCart } from "../context/cart-context";
import { useCatalog } from "../context/catalog-context";
import { usePageMeta } from "../lib/use-page-meta";
import { discountPercent, formatPrice, slugify } from "../utils/format";
import { maxQuantityFor } from "../utils/stock";
import { getProductBySlug } from "../utils/product_selectors";
import { getSellerBySlug } from "../utils/seller_profiles";

const TABS = ["Description", "Specifications"];

const formatSpecLabel = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());

function ProductView({ product }) {
    const { user } = useAuth();
    const { addItem } = useCart();
    const { sellers } = useCatalog();
    const orderOnWhatsApp = useWhatsAppOrder();
    const [imageIndex, setImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [tab, setTab] = useState(TABS[0]);

    const { id, name, category, price, originalPrice, images = [], badge, description, soldBy, features = [], specifications = {}, reviewsSummary, stock, ownerId } = product;

    const seller = getSellerBySlug(sellers, slugify(soldBy));
    const discount = discountPercent(price, originalPrice);
    const specs = Object.entries(specifications);
    const reviewCount = reviewsSummary?.count ?? 0;
    const average = reviewsSummary?.average ?? 0;
    const soldOut = stock === 0;
    const maxQuantity = maxQuantityFor(product);
    const isOwner = Boolean(user && ownerId && ownerId === user.id);

    const handleAdd = () => {
        addItem(id, quantity);
        toast.success(`${quantity > 1 ? `${quantity} x ` : ""}${name} added to cart`);
    };

    const handleOrder = () => {
        orderOnWhatsApp(slugify(soldBy), [{ product, quantity }]);
    };

    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8">
            <nav className="mb-4 text-sm text-secondary" aria-label="Breadcrumb">
                <Link to="/" className="hover:text-primary-background">Home</Link>
                <span className="mx-2">/</span>
                <Link to={`/search?category=${encodeURIComponent(category)}`} className="hover:text-primary-background">{category}</Link>
            </nav>

            <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-3 lg:col-span-7">
                    <div className="aspect-4/3 overflow-hidden rounded-lg border border-border bg-white">
                        <SmartImage src={images[imageIndex]} alt={name} className="h-full w-full object-cover" />
                    </div>
                    {images.length > 1 && (
                        <div className="flex gap-3 overflow-x-auto pb-1">
                            {images.map((imageUrl, index) => (
                                <button
                                    key={`${index}-${imageUrl.slice(-24)}`}
                                    type="button"
                                    aria-label={`Show image ${index + 1}`}
                                    onClick={() => setImageIndex(index)}
                                    className={`size-20 shrink-0 overflow-hidden rounded-md border-2 bg-white ${index === imageIndex ? "border-primary-background" : "border-transparent hover:border-border"}`}
                                >
                                    <SmartImage src={imageUrl} alt="" className="h-full w-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-5 lg:col-span-5">
                    <div>
                        {badge && (
                            <span className="mb-2 inline-block rounded bg-blue-50 px-2 py-0.5 text-xs font-medium text-primary-background">{badge}</span>
                        )}
                        <h1 className="text-3xl font-bold leading-tight text-primary">{name}</h1>
                        {reviewCount > 0 && (
                            <div className="mt-2 flex items-center gap-2">
                                <StarRating value={average} />
                                <a href="#reviews" className="text-sm font-medium text-primary-background hover:underline">
                                    {average.toFixed(1)} ({reviewCount.toLocaleString()} {reviewCount === 1 ? "rating" : "ratings"})
                                </a>
                            </div>
                        )}
                    </div>

                    <div className="rounded-lg border border-border bg-white p-6">
                        <div className="flex items-baseline gap-3">
                            <span className="text-4xl font-bold text-primary">{formatPrice(price)}</span>
                            {discount && (
                                <>
                                    <span className="text-lg text-secondary line-through">{formatPrice(originalPrice)}</span>
                                    <span className="rounded bg-green-100 px-2 py-0.5 text-sm font-semibold text-green-800">-{discount}%</span>
                                </>
                            )}
                        </div>
                        <p className={`mt-2 text-sm font-medium ${soldOut ? "text-red-600" : "text-green-700"}`}>
                            {soldOut ? "Sold out" : stock != null ? `${stock} in stock` : "Available"}
                        </p>

                        <div className="my-5 flex items-center gap-3 border-y border-border py-3">
                            <span className="material-symbols-outlined text-secondary" aria-hidden="true">storefront</span>
                            <div className="flex-1">
                                <p className="text-xs text-secondary">Sold by</p>
                                <Link to={`/seller-profile/${slugify(soldBy)}`} className="text-sm font-semibold text-primary hover:text-primary-background">
                                    {soldBy}
                                </Link>
                            </div>
                            {seller?.rating ? (
                                <div className="text-right">
                                    <p className="text-xs text-secondary">Seller rating</p>
                                    <p className="text-sm font-semibold text-primary">{seller.rating.toFixed(1)} / 5</p>
                                </div>
                            ) : null}
                        </div>

                        {isOwner ? (
                            <div className="rounded-lg bg-slate-50 p-4 text-sm text-secondary">
                                This is your listing. <Link to="/sell" className="font-semibold text-primary-background hover:underline">Edit it in your shop</Link>.
                            </div>
                        ) : (
                            <>
                                <div className="flex gap-3">
                                    <div className="flex h-11 items-center rounded-lg border border-border">
                                        <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((current) => current - 1)} className="flex h-full w-9 items-center justify-center text-secondary hover:bg-slate-100 disabled:opacity-40">
                                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">remove</span>
                                        </button>
                                        <span className="w-8 text-center font-medium" aria-live="polite">{quantity}</span>
                                        <button type="button" aria-label="Increase quantity" disabled={quantity >= maxQuantity} onClick={() => setQuantity((current) => current + 1)} className="flex h-full w-9 items-center justify-center text-secondary hover:bg-slate-100 disabled:opacity-40">
                                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
                                        </button>
                                    </div>
                                    <Button variant="whatsapp" className="flex-1" onClick={handleOrder} disabled={soldOut}>
                                        <WhatsAppIcon />
                                        Order on WhatsApp
                                    </Button>
                                </div>
                                <Button variant="outline" className="mt-3 w-full" onClick={handleAdd} disabled={soldOut}>
                                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">add_shopping_cart</span>
                                    Add to cart
                                </Button>
                                <p className="mt-4 text-xs leading-relaxed text-secondary">
                                    Payment and delivery are agreed directly with the seller on WhatsApp. OpenMarket does not take
                                    payments, so never pay in advance to someone you do not trust.{" "}
                                    <Link to="/returns" className="font-medium text-primary-background hover:underline">Buying safely</Link>
                                </p>
                            </>
                        )}
                        <div className="mt-3">
                            <ReportButton type="product" targetId={id} targetLabel={name} />
                        </div>
                    </div>

                    {features.length > 0 && (
                        <ul className="space-y-2 text-sm text-secondary">
                            {features.slice(0, 4).map((feature) => (
                                <li key={feature} className="flex gap-3">
                                    <span className="material-symbols-outlined text-[20px] text-primary-background" aria-hidden="true">check</span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <div className="mb-16">
                <div role="tablist" className="mb-6 flex gap-8 border-b border-border">
                    {TABS.map((label) => (
                        <button
                            key={label}
                            role="tab"
                            type="button"
                            aria-selected={tab === label}
                            onClick={() => setTab(label)}
                            className={`-mb-px border-b-2 px-1 py-3 text-sm font-semibold transition-colors ${tab === label ? "border-primary-background text-primary-background" : "border-transparent text-secondary hover:text-primary"}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {tab === "Description" ? (
                    <div className="max-w-3xl space-y-4 leading-relaxed text-secondary">
                        <p className="whitespace-pre-line">{description}</p>
                        {features.length > 0 && (
                            <ul className="list-disc space-y-1 pl-5">
                                {features.map((feature) => (
                                    <li key={feature}>{feature}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                ) : specs.length > 0 ? (
                    <dl className="max-w-2xl divide-y divide-border rounded-lg border border-border bg-white">
                        {specs.map(([label, value]) => (
                            <div key={label} className="flex justify-between gap-6 px-4 py-3 text-sm">
                                <dt className="text-secondary">{formatSpecLabel(label)}</dt>
                                <dd className="text-right font-medium text-primary">{Array.isArray(value) ? value.join(", ") : value}</dd>
                            </div>
                        ))}
                    </dl>
                ) : (
                    <p className="text-secondary">The seller has not listed any specifications.</p>
                )}
            </div>

            <div className="mb-16">
                <ReviewsSection product={product} />
            </div>

            <RelatedProducts product={product} />
        </div>
    );
}

export default function ProductDetails() {
    const { slug } = useParams();
    const { products } = useCatalog();
    const product = getProductBySlug(products, slug);

    usePageMeta(product ? product.name : "Product not found", product?.description?.slice(0, 160));

    if (!product) {
        return <NotFound title="Product not found" message="This product is no longer listed or the link is wrong." />;
    }

    // Keyed so gallery, quantity and tab reset when moving between products.
    return <ProductView key={product.id} product={product} />;
}
