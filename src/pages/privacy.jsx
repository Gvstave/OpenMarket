import LegalPage from "../features/legal/legal-page";
import { SUPPORT_EMAIL } from "../utils/contact_info";

const SECTIONS = [
    {
        heading: "What we collect",
        points: [
            "Account details: your name, email address and password (stored scrambled, never as plain text).",
            "For sellers: shop name, WhatsApp number, shop description and logo, and your TPIN if you choose to give it for business verification.",
            "Things you post: product listings and photos, wanted requests, reviews, and reports.",
            "Orders you send to sellers: the items, the seller and the status, so you and the seller can keep track.",
            "Basic technical data your browser sends, and information stored in your browser such as your cart and sign-in.",
        ],
    },
    {
        heading: "How we use it",
        points: [
            "To run your account and show your listings, requests and reviews.",
            "To let buyers and sellers reach each other.",
            "To keep the site safe: handling reports, preventing fraud and abuse.",
            "To email you about your account, such as confirming your email or resetting your password.",
        ],
    },
    {
        heading: "Who can see your information",
        points: [
            "A seller's shop name, logo, description and listings are public.",
            "A seller's WhatsApp number is available to signed-in buyers who contact the shop.",
            "The WhatsApp number on a wanted request is available to signed-in people who respond to it.",
            "When you contact someone on WhatsApp, WhatsApp's own privacy rules apply to that conversation.",
            "We do not sell your personal information.",
        ],
    },
    {
        heading: "How long we keep it",
        paragraphs: [
            "We keep your information while your account is open. Wanted requests disappear from the board after 30 days. When you delete your account, your profile and the things linked to it are removed.",
        ],
    },
    {
        heading: "Your choices",
        points: [
            "Change your name or password, or delete your account, in My account under Settings.",
            "Ask us to correct or delete other information, or ask what we hold about you, by emailing us.",
        ],
    },
    {
        heading: "Security",
        paragraphs: [
            "We use reasonable measures to protect your information, but no website can promise perfect security. Choose a strong password and do not share it.",
        ],
    },
    {
        heading: "Contact",
        paragraphs: [`Privacy questions or requests: ${SUPPORT_EMAIL}.`],
    },
];

export default function Privacy() {
    return (
        <LegalPage
            title="Privacy policy"
            intro="This explains what personal information OpenMarket collects, why, and the choices you have."
            sections={SECTIONS}
        />
    );
}
