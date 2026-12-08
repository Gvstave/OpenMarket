import { useNavigate } from "react-router-dom";
import Button from "../../shared/ui/button";
import ReportButton from "../../shared/ui/report-button";
import WhatsAppIcon from "../../shared/ui/whatsapp-icon";
import { openWhatsApp } from "../orders/use-whatsapp-order";
import { useAuth } from "../../context/auth-context";
import { useWanted } from "../../context/wanted-context";
import { formatPrice, timeAgo } from "../../utils/format";
import { buildWhatsAppLink, wantedReplyMessage } from "../../utils/whatsapp";

export default function WantedCard({ post }) {
    const { user } = useAuth();
    const { now } = useWanted();
    const navigate = useNavigate();
    const isOwner = user?.id === post.authorId;

    const handleRespond = () => {
        if (!user) {
            navigate("/login", { state: { from: "/wanted" } });
            return;
        }
        const message = wantedReplyMessage({
            posterName: post.authorName,
            title: post.title,
            responderName: user.shopName || user.name || user.email,
            origin: window.location.origin,
        });
        openWhatsApp(buildWhatsAppLink(post.whatsapp, message));
    };

    return (
        <article className="flex flex-col rounded-lg border border-border bg-white p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-secondary">
                {post.category && <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-primary">{post.category}</span>}
                {post.location && (
                    <span className="flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">location_on</span>
                        {post.location}
                    </span>
                )}
                <span className="ml-auto">{timeAgo(post.createdAt, now)}</span>
            </div>
            <h2 className="mt-3 text-lg font-semibold text-primary">{post.title}</h2>
            <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-secondary">{post.description}</p>
            {post.budget != null && (
                <p className="mt-3 text-sm text-primary">
                    Budget up to <span className="font-semibold">{formatPrice(post.budget)}</span>
                </p>
            )}
            <p className="mt-3 text-xs text-secondary">Posted by {post.authorName}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {isOwner ? (
                    <Button to="/account?tab=requests" variant="secondary" size="sm">Manage your request</Button>
                ) : (
                    <Button variant="whatsapp" size="sm" onClick={handleRespond}>
                        <WhatsAppIcon className="size-4" />
                        I can supply this
                    </Button>
                )}
                {!isOwner && <ReportButton type="wanted" targetId={post.id} targetLabel={post.title} />}
            </div>
        </article>
    );
}
