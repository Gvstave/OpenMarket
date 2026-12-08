import LegalPage from "../features/legal/legal-page";
import { SUPPORT_EMAIL } from "../utils/contact_info";

const SECTIONS = [
    {
        heading: "How buying works here",
        paragraphs: [
            "You find a product, send an order to the seller on WhatsApp, and agree the payment and delivery with them directly. OpenMarket does not handle your money and cannot reverse a payment.",
        ],
    },
    {
        heading: "Staying safe",
        points: [
            "Meet in a public place for collection where you can, and inspect the item before you pay.",
            "Be careful with sellers who ask for full payment in advance, especially from a new shop with no reviews.",
            "Keep the WhatsApp conversation and your mobile money receipt until the deal is finished.",
            "Check that the name on the mobile money number matches the shop before sending money.",
            "If a price looks too good to be true, ask questions first.",
            "Never share your PIN or a verification code with anyone, including someone claiming to be from OpenMarket.",
        ],
    },
    {
        heading: "Returns and refunds",
        paragraphs: [
            "Returns and refunds are agreed between you and the seller. Sellers should say in their listing or on WhatsApp whether they accept returns and how long you have. Get the agreement in writing in the chat before you pay.",
            "If an item is not as described or never arrives, contact the seller first. If you cannot sort it out, you may have rights under Zambian consumer law, and you can report the seller to us.",
        ],
    },
    {
        heading: "Reporting a problem",
        paragraphs: [
            `Use the Report button on a listing, shop, request or review, or email ${SUPPORT_EMAIL}. We review reports and may remove listings or close accounts. We cannot recover money, but reports help protect other buyers.`,
        ],
    },
    {
        heading: "Not allowed on OpenMarket",
        points: [
            "Illegal items, stolen goods and counterfeit products.",
            "Weapons, drugs and anything else that is unlawful to sell in Zambia.",
            "Listings that mislead buyers about what is being sold.",
        ],
    },
];

export default function Returns() {
    return (
        <LegalPage
            title="Buying safely and returns"
            intro="OpenMarket connects buyers and sellers but is not a party to the sale. Here is how to protect yourself and what happens if something goes wrong."
            sections={SECTIONS}
        />
    );
}
