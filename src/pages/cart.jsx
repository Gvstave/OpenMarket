import { Link } from "react-router-dom";
import { useCart } from "../shared/use-cart";
import Button from "../shared/ui/button";
import { createWhatsAppUrl } from "../utils/contact_info";

export default function Cart() {
    const { items, removeItem } = useCart();
    const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const orderMessage = [
        "Hello OpenMarket, I would like to request these items:",
        ...items.map((item) => `- ${item.name} x${item.quantity} (${item.soldBy}) — $${(Number(item.price) * item.quantity).toFixed(2)}`),
        `Subtotal: $${total.toFixed(2)}`,
        "",
        "Please confirm availability and share the mobile money payment details. I will wait for confirmation before sending payment.",
    ].join("\n");

    return (
        <main className="mx-auto min-h-[50vh] w-full max-w-5xl px-4 py-10 sm:px-6">
            <h1 className="text-3xl font-black text-primary">Your cart</h1>
            {items.length === 0 ? (
                <div className="mt-8 rounded-xl border border-border bg-white p-8 text-center">
                    <p className="text-secondary">Your cart is empty.</p>
                    <Link className="mt-5 inline-block font-bold text-primary-background hover:underline" to="/community">
                        Browse products
                    </Link>
                </div>
            ) : (
                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_18rem]">
                    <ul className="space-y-4">
                        {items.map((item) => (
                            <li key={item.id} className="flex items-center gap-4 rounded-xl border border-border bg-white p-4">
                                <img className="size-20 rounded-lg object-cover" src={item.image} alt={item.name} />
                                <div className="min-w-0 flex-1">
                                    <h2 className="truncate font-bold text-primary">{item.name}</h2>
                                    <p className="text-sm text-secondary">Qty: {item.quantity}</p>
                                    <p className="mt-1 font-semibold text-primary">${(Number(item.price) * item.quantity).toFixed(2)}</p>
                                </div>
                                <Button
                                    variant="ghost"
                                    className="h-10 px-3 text-sm"
                                    aria-label={`Remove ${item.name} from cart`}
                                    onClick={() => removeItem(item.id)}
                                >
                                    Remove
                                </Button>
                            </li>
                        ))}
                    </ul>
                    <aside className="h-fit rounded-xl border border-border bg-white p-6">
                        <h2 className="text-lg font-bold text-primary">Order summary</h2>
                        <p className="mt-4 flex justify-between text-secondary">
                            <span>Subtotal</span>
                            <span className="font-bold text-primary">${total.toFixed(2)}</span>
                        </p>
                        <p className="mt-3 text-sm text-secondary">
                            Confirm availability and arrange mobile money payment through WhatsApp. No payment is processed on this site.
                        </p>
                        <a
                            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-primary-background px-5 text-center font-bold text-white transition-colors hover:bg-primary-background/90"
                            href={createWhatsAppUrl(orderMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className="material-symbols-outlined" aria-hidden="true">chat</span>
                            Request order on WhatsApp
                        </a>
                    </aside>
                </div>
            )}
        </main>
    );
}
