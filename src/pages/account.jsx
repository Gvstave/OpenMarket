import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../shared/ui/button";
import EmptyState from "../shared/ui/empty-state";
import Input from "../shared/ui/input";
import WhatsAppIcon from "../shared/ui/whatsapp-icon";
import { StatusBadge } from "../features/seller/inquiry-list";
import { openWhatsApp } from "../features/orders/use-whatsapp-order";
import { useAuth } from "../context/auth-context";
import { useCatalog } from "../context/catalog-context";
import { useInquiries } from "../context/inquiries-context";
import { useWanted } from "../context/wanted-context";
import { API_ENABLED } from "../services/api";
import { usePageMeta } from "../lib/use-page-meta";
import { formatPrice, timeAgo } from "../utils/format";
import { validatePassword } from "../utils/validators";
import { buildWhatsAppLink, orderMessage } from "../utils/whatsapp";

const TABS = [
    { id: "orders", label: "My orders" },
    { id: "requests", label: "My requests" },
    { id: "settings", label: "Settings" },
];

function Orders() {
    const { user } = useAuth();
    const { sellers } = useCatalog();
    const { inquiries, setStatus } = useInquiries();
    const mine = inquiries.filter((inquiry) => inquiry.buyerId === user.id);

    if (!mine.length) {
        return (
            <EmptyState icon="receipt_long" title="No orders yet" message="Orders you send to sellers on WhatsApp are kept here so you can find them again.">
                <Button to="/search">Browse products</Button>
            </EmptyState>
        );
    }

    const reopen = (inquiry) => {
        const seller = sellers.find((entry) => entry.slug === inquiry.shopSlug);
        if (!seller?.whatsapp) {
            toast.error("This seller's WhatsApp number is not available.");
            return;
        }
        const message = orderMessage({
            shopName: inquiry.shopName,
            buyerName: user.name || user.email,
            items: inquiry.items,
            origin: window.location.origin,
        });
        openWhatsApp(buildWhatsAppLink(seller.whatsapp, message));
    };

    return (
        <ul className="space-y-4">
            {mine.map((inquiry) => (
                <li key={inquiry.id} className="rounded-lg border border-border bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-primary">{inquiry.shopName}</p>
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-secondary">{timeAgo(inquiry.createdAt)}</span>
                            <StatusBadge status={inquiry.status} />
                        </div>
                    </div>
                    <ul className="mt-3 space-y-1 text-sm text-secondary">
                        {inquiry.items.map((item) => (
                            <li key={item.productId}>{item.quantity} x {item.name}</li>
                        ))}
                    </ul>
                    <p className="mt-2 text-sm font-semibold text-primary">Total {formatPrice(inquiry.total)}</p>
                    {(inquiry.status === "new" || inquiry.status === "contacted") && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            <Button size="sm" variant="whatsapp" onClick={() => reopen(inquiry)}>
                                <WhatsAppIcon className="size-4" />
                                Open chat again
                            </Button>
                            <Button size="sm" variant="danger" onClick={() => setStatus(inquiry.id, "cancelled")}>Cancel order</Button>
                        </div>
                    )}
                </li>
            ))}
        </ul>
    );
}

function Requests() {
    const { user } = useAuth();
    const { posts, closePost, removePost, now } = useWanted();
    const mine = posts.filter((post) => post.authorId === user.id);

    if (!mine.length) {
        return (
            <EmptyState icon="campaign" title="No requests yet" message="Post what you are looking for and sellers will message you.">
                <Button to="/wanted/new">Post a request</Button>
            </EmptyState>
        );
    }

    return (
        <ul className="space-y-4">
            {mine.map((post) => (
                <li key={post.id} className="rounded-lg border border-border bg-white p-4">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <p className="font-semibold text-primary">{post.title}</p>
                            <p className="text-xs text-secondary">
                                {timeAgo(post.createdAt, now)} {post.status === "closed" ? "· Closed" : ""}
                            </p>
                        </div>
                        <div className="flex gap-2">
                            {post.status === "open" && (
                                <Button size="sm" variant="secondary" onClick={() => closePost(post.id)}>Mark as found</Button>
                            )}
                            <Button size="sm" variant="danger" onClick={() => { removePost(post.id); toast("Request deleted"); }}>Delete</Button>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}

function Settings() {
    const navigate = useNavigate();
    const { user, updateProfile, changePassword, deleteAccount } = useAuth();
    const { removeOwnerData } = useCatalog();
    const { removeForUser } = useInquiries();
    const { removePostsBy } = useWanted();
    const [name, setName] = useState(user.name ?? "");
    const [passwords, setPasswords] = useState({ current: "", next: "" });
    const [passwordError, setPasswordError] = useState("");

    const saveName = async (event) => {
        event.preventDefault();
        try {
            await updateProfile({ name: name.trim() });
            toast.success("Name updated");
        } catch (error) {
            toast.error(error.message);
        }
    };

    const savePassword = async (event) => {
        event.preventDefault();
        setPasswordError("");
        const problem = validatePassword(passwords.next);
        if (problem) {
            setPasswordError(problem);
            return;
        }
        try {
            await changePassword(passwords.current, passwords.next);
            setPasswords({ current: "", next: "" });
            toast.success("Password changed");
        } catch (error) {
            setPasswordError(error.message);
        }
    };

    const handleDelete = async () => {
        const warning = user.role === "seller"
            ? "Delete your account? Your shop and all your listings will be removed. This cannot be undone."
            : "Delete your account? This cannot be undone.";
        if (!window.confirm(warning)) return;
        try {
            removeOwnerData(user.id);
            removeForUser(user.id);
            removePostsBy(user.id);
            await deleteAccount();
            toast.success("Your account was deleted");
            navigate("/");
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="max-w-xl space-y-8">
            <form onSubmit={saveName} className="space-y-4 rounded-lg border border-border bg-white p-6">
                <h2 className="text-lg font-bold text-primary">Your details</h2>
                <Input label="Name" value={name} onChange={(event) => setName(event.target.value)} required />
                <div>
                    <p className="text-sm font-medium text-primary">Email</p>
                    <p className="text-secondary">
                        {user.email}
                        {API_ENABLED && user.emailVerified === false && <span className="ml-2 text-amber-700">(not confirmed)</span>}
                    </p>
                </div>
                <Button type="submit">Save</Button>
            </form>

            <form onSubmit={savePassword} className="space-y-4 rounded-lg border border-border bg-white p-6">
                <h2 className="text-lg font-bold text-primary">Change password</h2>
                <Input label="Current password" password autoComplete="current-password" value={passwords.current} onChange={(event) => setPasswords((current) => ({ ...current, current: event.target.value }))} required />
                <Input label="New password" password autoComplete="new-password" hint="(8+ characters, letters and a number)" value={passwords.next} onChange={(event) => setPasswords((current) => ({ ...current, next: event.target.value }))} required />
                {passwordError && <p role="alert" className="text-sm text-red-600">{passwordError}</p>}
                <Button type="submit">Change password</Button>
            </form>

            <section className="rounded-lg border border-red-200 bg-white p-6">
                <h2 className="text-lg font-bold text-primary">Delete account</h2>
                <p className="mt-1 text-sm text-secondary">Removes your account and the information linked to it.</p>
                <Button variant="danger" className="mt-4 border border-red-200" onClick={handleDelete}>Delete my account</Button>
            </section>
        </div>
    );
}

export default function Account() {
    usePageMeta("My account");
    const { user } = useAuth();
    const [params, setParams] = useSearchParams();
    const tab = TABS.some((entry) => entry.id === params.get("tab")) ? params.get("tab") : "orders";

    return (
        <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-bold text-primary">My account</h1>
                    <p className="mt-1 text-secondary">{user.name || user.email}</p>
                </div>
                {user.role === "seller" && <Button to="/sell" variant="outline">Go to my shop</Button>}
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
                    </button>
                ))}
            </div>

            {tab === "orders" && <Orders />}
            {tab === "requests" && <Requests />}
            {tab === "settings" && <Settings />}
        </div>
    );
}
