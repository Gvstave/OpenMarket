import { useCallback } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import { useCatalog } from "../../context/catalog-context";
import { useInquiries } from "../../context/inquiries-context";
import { buildWhatsAppLink, orderMessage } from "../../utils/whatsapp";

export function openWhatsApp(link) {
    const opened = window.open(link, "_blank", "noopener");
    if (!opened) {
        window.location.assign(link);
    }
}

// Returns a function that sends an order to a seller on WhatsApp and records it.
// `lines` are { product, quantity } entries for one seller.
export function useWhatsAppOrder() {
    const { user } = useAuth();
    const { sellers } = useCatalog();
    const { createInquiry } = useInquiries();
    const navigate = useNavigate();
    const location = useLocation();

    return useCallback(
        (shopSlug, lines) => {
            if (!user) {
                toast("Sign in to send an order.");
                navigate("/login", { state: { from: location.pathname + location.search } });
                return null;
            }

            const shop = sellers.find((seller) => seller.slug === shopSlug);
            if (!shop?.whatsapp) {
                toast.error("This seller has not added a WhatsApp number yet.");
                return null;
            }
            if (shop.ownerId && shop.ownerId === user.id) {
                toast.error("This is your own shop.");
                return null;
            }

            const items = lines.map(({ product, quantity }) => ({
                productId: product.id,
                name: product.name,
                slug: product.slug,
                price: product.price,
                quantity,
            }));
            const inquiry = createInquiry({ buyer: user, shop: { ownerId: shop.ownerId, name: shop.name }, items });
            const message = orderMessage({
                shopName: shop.name,
                buyerName: user.name || user.email,
                items,
                origin: window.location.origin,
            });
            openWhatsApp(buildWhatsAppLink(shop.whatsapp, message));
            toast.success("Order saved. Finish the conversation in WhatsApp.");
            return inquiry;
        },
        [user, sellers, createInquiry, navigate, location]
    );
}
