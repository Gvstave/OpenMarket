import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../shared/ui/button";
import EmptyState from "../shared/ui/empty-state";
import SmartImage from "../shared/ui/smart-image";
import ProductForm from "../features/seller/product-form";
import InquiryList from "../features/seller/inquiry-list";
import { useAuth } from "../context/auth-context";
import { useCatalog } from "../context/catalog-context";
import { useInquiries } from "../context/inquiries-context";
import { usePageMeta } from "../lib/use-page-meta";
import { formatPrice, slugify } from "../utils/format";

function Notice({ title, message, children }) {
    return (
        <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
            <h1 className="text-2xl font-bold text-primary">{title}</h1>
            <p className="mt-2 text-secondary">{message}</p>
            <div className="mt-6 flex gap-3">{children}</div>
        </div>
    );
}

const TABS = [
    { id: "products", label: "Products" },
    { id: "orders", label: "Orders" },
];

export default function Sell() {
    usePageMeta("Sell on OpenMarket");
    const { user } = useAuth();
    const { products, shops, addProduct, updateProduct, removeProduct } = useCatalog();
    const { inquiries, setStatus } = useInquiries();
    const [params, setParams] = useSearchParams();
    const [editingId, setEditingId] = useState(null);

    if (!user) {
        return (
            <Notice title="Sell on OpenMarket" message="Sign in with a seller account to list products, or create one in a couple of minutes.">
                <Button to="/login" state={{ from: "/sell" }}>Sign in</Button>
                <Button to="/sign-up" variant="outline">Create seller account</Button>
            </Notice>
        );
    }

    if (user.role !== "seller") {
        return (
            <Notice title="This is a buyer account" message="Listing products needs a seller account. You can create one with a different email address.">
                <Button to="/sign-up">Create seller account</Button>
            </Notice>
        );
    }

    const shop = shops.find((entry) => entry.ownerId === user.id);
    const myProducts = products.filter((product) => product.ownerId === user.id);
    const myOrders = inquiries.filter((inquiry) => inquiry.ownerId === user.id);
    const newOrders = myOrders.filter((inquiry) => inquiry.status === "new").length;
    const tab = TABS.some((entry) => entry.id === params.get("tab")) ? params.get("tab") : "products";
    const editing = myProducts.find((product) => product.id === editingId);

    const handleAdd = (input) => {
        addProduct(input, shop);
        toast.success("Product listed");
    };

    const handleUpdate = (input) => {
        updateProduct(editing.id, input);
        setEditingId(null);
        toast.success("Product updated");
    };

    return (
        <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-bold text-primary">{user.shopName}</h1>
                    <p className="mt-1 text-secondary">List products and keep track of orders from buyers.</p>
                </div>
                <div className="flex gap-3">
                    <Button to="/set-seller-profile" variant="outline">Edit shop profile</Button>
                    <Button to={`/seller-profile/${slugify(user.shopName)}`} variant="secondary">View public shop</Button>
                </div>
            </div>

            <div role="tablist" className="mb-6 flex gap-8 border-b border-border">
                {TABS.map((entry) => (
                    <button
                        key={entry.id}
                        role="tab"
                        type="button"
                        aria-selected={tab === entry.id}
                        onClick={() => setParams({ tab: entry.id }, { replace: true })}
                        className={`-mb-px border-b-2 px-1 py-3 text-sm font-semibold ${tab === entry.id ? "border-primary-background text-primary-background" : "border-transparent text-secondary hover:text-primary"}`}
                    >
                        {entry.label}
                        {entry.id === "orders" && newOrders > 0 && (
                            <span className="ml-2 rounded-full bg-primary-background px-2 py-0.5 text-xs text-white">{newOrders}</span>
                        )}
                    </button>
                ))}
            </div>

            {tab === "orders" ? (
                <InquiryList inquiries={myOrders} onStatus={setStatus} />
            ) : !shop?.whatsapp ? (
                <EmptyState icon="chat" title="Add your WhatsApp number first" message="Buyers contact you on WhatsApp, so your shop needs a number before you can list products.">
                    <Button to="/set-seller-profile">Add WhatsApp number</Button>
                </EmptyState>
            ) : (
                <div className="grid gap-8 lg:grid-cols-5">
                    <div className="lg:col-span-3">
                        <ProductForm
                            key={editing ? editing.id : "new"}
                            product={editing}
                            onSubmit={editing ? handleUpdate : handleAdd}
                            onCancel={() => setEditingId(null)}
                        />
                    </div>

                    <section className="lg:col-span-2">
                        <h2 className="mb-4 text-xl font-bold text-primary">Your products ({myProducts.length})</h2>
                        {myProducts.length === 0 ? (
                            <p className="rounded-lg border border-border bg-white p-6 text-sm text-secondary">
                                Nothing listed yet. Products you add will appear here and in search.
                            </p>
                        ) : (
                            <ul className="divide-y divide-border rounded-lg border border-border bg-white">
                                {myProducts.map((product) => (
                                    <li key={product.id} className="flex items-center gap-3 p-3">
                                        <SmartImage src={product.images[0]} alt="" className="size-14 shrink-0 rounded-md object-cover" />
                                        <div className="min-w-0 flex-1">
                                            <Link to={`/product/${product.slug}`} className="block truncate text-sm font-semibold text-primary hover:text-primary-background">
                                                {product.name}
                                            </Link>
                                            <p className="text-sm text-secondary">
                                                {formatPrice(product.price)}
                                                {product.stock === 0 && <span className="ml-2 font-medium text-red-600">Sold out</span>}
                                                {product.stock > 0 && <span className="ml-2">{product.stock} left</span>}
                                            </p>
                                        </div>
                                        <button type="button" aria-label={`Edit ${product.name}`} onClick={() => setEditingId(product.id)} className="text-secondary hover:text-primary-background">
                                            <span className="material-symbols-outlined" aria-hidden="true">edit</span>
                                        </button>
                                        <button
                                            type="button"
                                            aria-label={`Remove ${product.name}`}
                                            onClick={() => {
                                                if (!window.confirm(`Remove "${product.name}"?`)) return;
                                                removeProduct(product.id);
                                                if (editingId === product.id) setEditingId(null);
                                                toast("Product removed");
                                            }}
                                            className="text-secondary hover:text-red-600"
                                        >
                                            <span className="material-symbols-outlined" aria-hidden="true">delete</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            )}
        </div>
    );
}
