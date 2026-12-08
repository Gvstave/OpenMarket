import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../shared/ui/button";
import Input from "../../shared/ui/input";
import TextArea from "../../shared/ui/text-area";
import StarRating from "../../shared/ui/star-rating";
import ReportButton from "../../shared/ui/report-button";
import { useAuth } from "../../context/auth-context";
import { useInquiries } from "../../context/inquiries-context";
import { useReviews } from "../../context/reviews-context";
import { getInitials } from "../../utils/format";

function ReviewForm({ onSubmit, onCancel }) {
    const [rating, setRating] = useState(5);
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit({ rating, title: title.trim(), body: body.trim() });
    };

    return (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-lg border border-border bg-white p-5">
            <div>
                <span className="mb-1 block text-sm font-medium text-primary">Your rating</span>
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            aria-label={`${star} star${star > 1 ? "s" : ""}`}
                            aria-pressed={rating === star}
                            onClick={() => setRating(star)}
                            className={`material-symbols-outlined text-3xl ${star <= rating ? "icon-fill text-amber-400" : "text-border"}`}
                        >
                            star
                        </button>
                    ))}
                </div>
            </div>
            <Input label="Title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={80} required />
            <TextArea label="Review" value={body} onChange={(event) => setBody(event.target.value)} maxLength={600} rows={4} required />
            <div className="flex gap-3">
                <Button type="submit">Post review</Button>
                <Button variant="secondary" onClick={onCancel}>Cancel</Button>
            </div>
        </form>
    );
}

export default function ReviewsSection({ product }) {
    const { user } = useAuth();
    const { reviewsByProduct, addReview } = useReviews();
    const { hasCompleted } = useInquiries();
    const [writing, setWriting] = useState(false);

    const reviews = reviewsByProduct[product.id] ?? [];
    const summary = product.reviewsSummary;
    const count = summary?.count ?? 0;
    const average = summary?.average ?? 0;
    const rows = [5, 4, 3, 2, 1].map((star) => ({ star, percent: Number(summary?.breakdown?.[star] ?? 0) }));
    const hasBreakdown = rows.some((row) => row.percent > 0);

    const isOwner = Boolean(user && product.ownerId === user.id);
    const alreadyReviewed = Boolean(user && reviews.some((review) => review.authorId === user.id));

    const handleSubmit = (input) => {
        try {
            addReview(product.id, {
                id: crypto.randomUUID(),
                authorId: user.id,
                author: user.name || user.shopName || "Buyer",
                createdAt: new Date().toISOString(),
                verified: hasCompleted(user.id, product.id),
                ...input,
            });
            setWriting(false);
            toast.success("Thanks, your review was posted");
        } catch (error) {
            toast.error(error.message);
        }
    };

    let action = null;
    if (!user) {
        action = (
            <p className="mt-6 text-sm text-secondary">
                <Button to="/login" variant="outline" size="sm">Sign in</Button> to write a review.
            </p>
        );
    } else if (isOwner) {
        action = <p className="mt-6 text-sm text-secondary">You cannot review your own product.</p>;
    } else if (alreadyReviewed) {
        action = <p className="mt-6 text-sm text-secondary">You have already reviewed this product.</p>;
    } else if (!writing) {
        action = (
            <Button variant="outline" className="mt-6 w-full" onClick={() => setWriting(true)}>
                Write a review
            </Button>
        );
    }

    return (
        <section id="reviews" className="scroll-mt-24">
            <h2 className="mb-6 text-2xl font-bold text-primary">Customer reviews</h2>
            <div className="grid gap-10 lg:grid-cols-3">
                <div className="h-fit rounded-lg border border-border bg-white p-6">
                    {count > 0 ? (
                        <>
                            <div className="flex items-end gap-3">
                                <span className="text-4xl font-bold text-primary">{average.toFixed(1)}</span>
                                <div className="pb-1">
                                    <StarRating value={average} size={18} />
                                    <p className="text-sm text-secondary">{count.toLocaleString()} {count === 1 ? "rating" : "ratings"}</p>
                                </div>
                            </div>
                            {hasBreakdown && (
                                <div className="mt-5 space-y-2">
                                    {rows.map((row) => (
                                        <div key={row.star} className="flex items-center gap-3 text-sm">
                                            <span className="w-3 text-secondary">{row.star}</span>
                                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                                                <div className="h-full rounded-full bg-primary-background" style={{ width: `${row.percent}%` }} />
                                            </div>
                                            <span className="w-9 text-right text-secondary">{row.percent}%</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <p className="text-sm text-secondary">No ratings yet.</p>
                    )}
                    {action}
                </div>

                <div className="lg:col-span-2">
                    {writing && <ReviewForm onSubmit={handleSubmit} onCancel={() => setWriting(false)} />}
                    {reviews.length === 0 && !writing ? (
                        <p className="text-secondary">No written reviews yet.</p>
                    ) : (
                        <ul className="mt-2 space-y-6">
                            {reviews.map((review) => (
                                <li key={review.id} className="border-b border-border pb-6">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-primary">
                                                {getInitials(review.author)}
                                            </span>
                                            <div>
                                                <p className="text-sm font-semibold text-primary">{review.author}</p>
                                                <p className="text-xs text-secondary">
                                                    {new Date(review.createdAt).toLocaleDateString()}
                                                    {review.verified && <span className="ml-2 font-medium text-green-700">Order confirmed by seller</span>}
                                                </p>
                                            </div>
                                        </div>
                                        <StarRating value={review.rating} size={16} />
                                    </div>
                                    <h3 className="mt-3 font-semibold text-primary">{review.title}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-secondary">{review.body}</p>
                                    <div className="mt-2">
                                        <ReportButton type="review" targetId={review.id} targetLabel={`${review.title} (${product.name})`} />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}
