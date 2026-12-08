import Button from "../../shared/ui/button";
import EmptyState from "../../shared/ui/empty-state";
import { formatPrice, timeAgo } from "../../utils/format";
import { INQUIRY_STATUS } from "../../utils/inquiry_status";

const STATUS_STYLE = {
    new: "bg-blue-50 text-primary-background",
    contacted: "bg-amber-50 text-amber-800",
    completed: "bg-green-50 text-green-800",
    cancelled: "bg-slate-100 text-slate-600",
};

export function StatusBadge({ status }) {
    return <span className={`rounded px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[status]}`}>{INQUIRY_STATUS[status]}</span>;
}

// Orders sent to this shop on WhatsApp. The seller moves each one along as it progresses.
export default function InquiryList({ inquiries, onStatus }) {
    if (!inquiries.length) {
        return (
            <EmptyState
                icon="chat"
                title="No orders yet"
                message="When a buyer sends you an order from the site, it is listed here so you can keep track of it."
            />
        );
    }

    return (
        <ul className="space-y-4">
            {inquiries.map((inquiry) => (
                <li key={inquiry.id} className="rounded-lg border border-border bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-primary">{inquiry.buyerName}</p>
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-secondary">{timeAgo(inquiry.createdAt)}</span>
                            <StatusBadge status={inquiry.status} />
                        </div>
                    </div>
                    <ul className="mt-3 space-y-1 text-sm text-secondary">
                        {inquiry.items.map((item) => (
                            <li key={item.productId}>
                                {item.quantity} x {item.name} <span className="text-primary">({formatPrice(item.price * item.quantity)})</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-2 text-sm font-semibold text-primary">Total {formatPrice(inquiry.total)}</p>
                    {(inquiry.status === "new" || inquiry.status === "contacted") && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            {inquiry.status === "new" && (
                                <Button size="sm" variant="secondary" onClick={() => onStatus(inquiry.id, "contacted")}>Mark in conversation</Button>
                            )}
                            <Button size="sm" onClick={() => onStatus(inquiry.id, "completed")}>Mark completed</Button>
                            <Button size="sm" variant="danger" onClick={() => onStatus(inquiry.id, "cancelled")}>Cancel</Button>
                        </div>
                    )}
                </li>
            ))}
        </ul>
    );
}
