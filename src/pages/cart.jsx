import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../shared/ui/button";
import SmartImage from "../shared/ui/smart-image";
import WhatsAppIcon from "../shared/ui/whatsapp-icon";
import { useWhatsAppOrder } from "../features/orders/use-whatsapp-order";
import { useCart } from "../context/cart-context";
import { usePageMeta } from "../lib/use-page-meta";
import { formatPrice, slugify } from "../utils/format";
import { maxQuantityFor } from "../utils/stock";

function groupBySeller(items) {
    const groups = new Map();
    items.forEach((line) => {
        const slug = slugify(line.product.soldBy);
        const group = groups.get(slug) ?? { slug, name: line.product.soldBy, lines: [] };
        group.lines.push(line);
        groups.set(slug, group);
    });
    return [...groups.values()];
}

export default function Cart() {
    usePageMeta("Cart");
    const { items, setQuantity, removeItem, removeItems, clearCart } = useCart();
    const orderOnWhatsApp = useWhatsAppOrder();

    if (items.length === 0) {
        return (
            <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
                <span className="material-symbols-outlined text-5xl text-slate-300" aria-hidden="true">shopping_cart</span>
                <h1 className="mt-3 text-2xl font-bold text-primary">Your cart is empty</h1>
                <p className="mt-2 text-secondary">Add a product and it will show up here.</p>
                <Button to="/search" className="mt-6">Browse products</Button>
            </div>
        );
    }

    const groups = groupBySeller(items);

    const sendOrder = (group) => {
        const available = group.lines.filter((line) => line.product.stock !== 0);
        if (!available.length) {
            toast.error("Everything from this seller is sold out.");
            return;
        }
        const inquiry = orderOnWhatsApp(group.slug, available);
        if (inquiry) {
            removeItems(available.map((line) => line.productId));
        }
    };

    return (
        <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-2 flex items-end justify-between">
                <h1 className="text-3xl font-bold text-primary">Cart</h1>
                <button
                    type="button"
                    onClick={() => {
                        clearCart();
                        toast("Cart cleared");
                    }}
                    className="text-sm font-medium text-secondary hover:text-red-600"
                >
                    Clear cart
                </button>
            </div>
            <p className="mb-6 text-sm text-secondary">
                Orders go to each seller separately on WhatsApp. You agree payment and delivery with them directly.
            </p>

            <div className="space-y-6">
                {groups.map((group) => {
                    const subtotal = group.lines.reduce((total, line) => total + line.product.price * line.quantity, 0);
                    return (
                        <section key={group.slug} className="rounded-lg border border-border bg-white">
                            <header className="flex items-center justify-between border-b border-border px-4 py-3">
                                <Link to={`/seller-profile/${group.slug}`} className="font-semibold text-primary hover:text-primary-background">
                                    {group.name}
                                </Link>
                                <span className="text-sm text-secondary">{group.lines.length} {group.lines.length === 1 ? "item" : "items"}</span>
                            </header>
                            <ul className="divide-y divide-border">
                                {group.lines.map(({ product, quantity }) => (
                                    <li key={product.id} className="flex gap-4 p-4">
                                        <Link to={`/product/${product.slug}`} className="size-20 shrink-0 overflow-hidden rounded-md bg-slate-100">
                                            <SmartImage src={product.images?.[0]} alt={product.name} className="h-full w-full object-cover" />
                                        </Link>
                                        <div className="flex min-w-0 flex-1 flex-col">
                                            <Link to={`/product/${product.slug}`} className="font-semibold text-primary hover:text-primary-background">
                                                {product.name}
                                            </Link>
                                            {product.stock === 0 && <p className="text-sm font-medium text-red-600">Sold out</p>}
                                            <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                                                <div className="flex items-center rounded-lg border border-border">
                                                    <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(product.id, quantity - 1)} disabled={quantity <= 1} className="flex size-8 items-center justify-center text-secondary hover:bg-slate-100 disabled:opacity-40">
                                                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">remove</span>
                                                    </button>
                                                    <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                                                    <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(product.id, quantity + 1)} disabled={quantity >= maxQuantityFor(product)} className="flex size-8 items-center justify-center text-secondary hover:bg-slate-100 disabled:opacity-40">
                                                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
                                                    </button>
                                                </div>
                                                <p className="font-bold text-primary">{formatPrice(product.price * quantity)}</p>
                                            </div>
                                        </div>
                                        <button type="button" aria-label={`Remove ${product.name}`} onClick={() => removeItem(product.id)} className="self-start text-secondary hover:text-red-600">
                                            <span className="material-symbols-outlined" aria-hidden="true">close</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
                                <p className="text-sm text-secondary">
                                    Subtotal <span className="ml-1 text-lg font-bold text-primary">{formatPrice(subtotal)}</span>
                                </p>
                                <Button variant="whatsapp" onClick={() => sendOrder(group)}>
                                    <WhatsAppIcon />
                                    Send order to {group.name}
                                </Button>
                            </footer>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}
