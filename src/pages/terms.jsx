import LegalPage from "../features/legal/legal-page";
import { SUPPORT_EMAIL } from "../utils/contact_info";

const SECTIONS = [
    {
        heading: "What OpenMarket is",
        paragraphs: [
            "OpenMarket is a place where sellers list products and buyers find them and contact each other. We do not sell the products, we do not take payments, and we do not deliver anything. Every sale is an agreement between the buyer and the seller.",
        ],
    },
    {
        heading: "Your account",
        points: [
            "You must give accurate details and keep your password private.",
            "You are responsible for what happens under your account.",
            "You can delete your account at any time from My account, under Settings.",
        ],
    },
    {
        heading: "Rules for sellers",
        points: [
            "List only items you own or are allowed to sell, and describe them honestly, including condition and price.",
            "Do not list illegal items, stolen goods, weapons, counterfeit goods, or anything else the law does not allow you to sell.",
            "Reply to buyers on the WhatsApp number you gave us, and keep your stock and prices up to date.",
            "You are responsible for delivering what you promised, for any refunds or returns you offer, and for any tax that applies to your sales.",
        ],
    },
    {
        heading: "Rules for buyers",
        points: [
            "Check the item and agree the price, payment and delivery with the seller before you pay.",
            "Do not post requests for illegal items or use the site to harass anyone.",
            "Reviews must be honest and based on your own experience.",
        ],
    },
    {
        heading: "Payments and disputes",
        paragraphs: [
            "Because payment happens outside OpenMarket, we cannot refund money, hold money, or decide who is right in a dispute. If something goes wrong, contact the other person first, then use the Report button so we can act on the account or listing. See Buying safely and returns for advice.",
        ],
    },
    {
        heading: "Content and removal",
        paragraphs: [
            "You keep ownership of what you post, and you let us display it on OpenMarket. We may remove listings, requests, reviews or accounts that break these terms, are reported as scams, or put others at risk.",
        ],
    },
    {
        heading: "Limits on our responsibility",
        paragraphs: [
            "We work to keep the site available and accurate, but we do not guarantee that listings are correct, that sellers or buyers will behave honestly, or that the site will never be interrupted. To the extent the law allows, we are not responsible for losses from deals made between users.",
        ],
    },
    {
        heading: "Changes and law",
        paragraphs: [
            "We may update these terms and will change the date above when we do. Using the site after a change means you accept it. These terms are governed by the laws of Zambia.",
        ],
    },
    {
        heading: "Contact",
        paragraphs: [`Questions about these terms: ${SUPPORT_EMAIL}.`],
    },
];

export default function Terms() {
    return (
        <LegalPage
            title="Terms of use"
            intro="By creating an account or using OpenMarket you agree to these terms. Please read them."
            sections={SECTIONS}
        />
    );
}
