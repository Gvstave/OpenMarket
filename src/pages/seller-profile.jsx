import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../shared/ui/button";
import EmptyState from "../shared/ui/empty-state";
import ProductCard from "../shared/ui/product-card";
import ReportButton from "../shared/ui/report-button";
import StarRating from "../shared/ui/star-rating";
import Select from "../shared/ui/select";
import WhatsAppIcon from "../shared/ui/whatsapp-icon";
import { openWhatsApp } from "../features/orders/use-whatsapp-order";
import NotFound from "./not-found";
import { useAuth } from "../context/auth-context";
import { useCatalog } from "../context/catalog-context";
import { usePageMeta } from "../lib/use-page-meta";
import { getSellerBySlug } from "../utils/seller_profiles";
import { getInitials } from "../utils/format";
import { SORT_OPTIONS, sortProducts } from "../utils/product_filters";
import { buildWhatsAppLink, shopMessage } from "../utils/whatsapp";

export default function SellerProfile() {
    const { sellerId } = useParams();
    const navigate = useNavigate();
    const { products, sellers } = useCatalog();
    const { user } = useAuth();
    const [category, setCategory] = useState("");
    const [sort, setSort] = useState("relevance");

    const seller = getSellerBySlug(sellers, sellerId);
    usePageMeta(seller ? seller.name : "Seller not found", seller?.description || seller?.about);

    if (!seller) {
        return <NotFound title="Seller not found" message="We could not find a shop with that name." />;
    }

    const isOwner = Boolean(user && seller.ownerId && seller.ownerId === user.id);

    const sellerProducts = seller.productIds.map((id) => products.find((product) => product.id === id)).filter(Boolean);
    const visible = sortProducts(
        category ? sellerProducts.filter((product) => product.category === category) : sellerProducts,
        sort
    );

    const handleMessage = () => {
        if (!user) {
            navigate("/login", { state: { from: `/seller-profile/${seller.slug}` } });
            return;
        }
        openWhatsApp(buildWhatsAppLink(seller.whatsapp, shopMessage({ shopName: seller.name, buyerName: user.name || user.email })));
    };

    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-8">
            <section className="rounded-lg border border-border bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    {seller.logo ? (
                        <img src={seller.logo} alt="" className="size-20 rounded-lg object-cover" />
                    ) : (
                        <div className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-primary-background/10 text-2xl font-bold text-primary-background">
                            {getInitials(seller.name)}
                        </div>
                    )}
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold text-primary">{seller.name}</h1>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-secondary">
                            {seller.rating ? (
                                <span className="flex items-center gap-1.5">
                                    <StarRating value={seller.rating} size={16} />
                                    {seller.rating.toFixed(1)} from {seller.reviewCount.toLocaleString()} {seller.reviewCount === 1 ? "rating" : "ratings"}
                                </span>
                            ) : (
                                <span>No ratings yet</span>
                            )}
                            <span>{seller.itemCount} {seller.itemCount === 1 ? "item" : "items"}</span>
                        </div>
                    </div>
                    {isOwner ? (
                        <Button to="/sell">Manage shop</Button>
                    ) : seller.whatsapp ? (
                        <Button variant="whatsapp" onClick={handleMessage}>
                            <WhatsAppIcon />
                            Message on WhatsApp
                        </Button>
                    ) : null}
                </div>
                <p className="mt-5 max-w-2xl text-secondary">{seller.description || seller.about}</p>
                {!isOwner && (
                    <div className="mt-4">
                        <ReportButton type="seller" targetId={seller.slug} targetLabel={seller.name} />
                    </div>
                )}
            </section>

            {sellerProducts.length === 0 ? (
                <div className="mt-8">
                    <EmptyState icon="inventory_2" title="No products yet" message="This shop has not listed anything. Check back soon." />
                </div>
            ) : (
                <div className="mt-8 flex flex-col gap-8 lg:flex-row">
                    <aside className="w-full shrink-0 lg:w-56">
                        <h2 className="mb-3 font-semibold text-primary">Categories</h2>
                        <ul className="space-y-1 text-sm">
                            <li>
                                <button type="button" onClick={() => setCategory("")} className={`flex w-full justify-between rounded px-2 py-1.5 ${!category ? "bg-primary-background/10 font-medium text-primary-background" : "text-secondary hover:text-primary"}`}>
                                    <span>All products</span>
                                    <span>{seller.itemCount}</span>
                                </button>
                            </li>
                            {seller.categories.map((entry) => (
                                <li key={entry.name}>
                                    <button type="button" onClick={() => setCategory(entry.name)} className={`flex w-full justify-between rounded px-2 py-1.5 ${category === entry.name ? "bg-primary-background/10 font-medium text-primary-background" : "text-secondary hover:text-primary"}`}>
                                        <span>{entry.name}</span>
                                        <span>{entry.count}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </aside>

                    <section className="min-w-0 flex-1">
                        <div className="mb-6 flex items-center justify-between gap-4">
                            <h2 className="text-xl font-bold text-primary">Products</h2>
                            <div className="w-48">
                                <Select aria-label="Sort products" options={SORT_OPTIONS} value={sort} onChange={(event) => setSort(event.target.value)} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
                            {visible.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                </div>
            )}
        </div>
    )
}
