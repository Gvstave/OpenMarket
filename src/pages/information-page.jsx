import { Link, useLocation } from "react-router-dom";

const informationPages = {
    partnerships: {
        title: "Partnerships",
        description: "Interested in working with OpenMarket? Tell us about your organization and the partnership you have in mind.",
        action: "Contact our team",
        destination: "/contact-us",
    },
    "report-issue": {
        title: "Report an issue",
        description: "Let our support team know about a problem with the marketplace, an order, or a seller listing.",
        action: "Send a report",
        destination: "/contact-us",
    },
    "trust-safety": {
        title: "Trust & Safety",
        description: "If something does not look right, pause the transaction and contact our support team. Never share your password or verification codes with another person.",
        action: "Get support",
        destination: "/help-center",
    },
    "seller-hub": {
        title: "Seller Hub",
        description: "Start setting up your shop profile to introduce your business to the OpenMarket community.",
        action: "Set up a seller account",
        destination: "/sell",
    },
    "merchant-rules": {
        title: "Merchant guidelines",
        description: "Create accurate listings, describe item condition clearly, keep prices and availability up to date, and respond to buyer questions promptly.",
        action: "Ask a question",
        destination: "/contact-us",
    },
    "marketing-tools": {
        title: "Seller marketing tools",
        description: "Seller campaign and promotion tools are not available in this preview. Contact us to discuss seller support.",
        action: "Contact seller support",
        destination: "/contact-us",
    },
    fees: {
        title: "Seller fees",
        description: "A current fee schedule is not available in this preview. Please contact the team for confirmed pricing before listing products.",
        action: "Ask about fees",
        destination: "/contact-us",
    },
    "privacy-policy": {
        title: "Privacy policy",
        description: "The complete privacy policy has not been provided in this project. Please contact OpenMarket for the current policy before sharing personal information.",
        action: "Contact support",
        destination: "/contact-us",
    },
    "terms-of-service": {
        title: "Terms of service",
        description: "The complete terms of service have not been provided in this project. Please contact OpenMarket for the current terms before using marketplace services.",
        action: "Contact support",
        destination: "/contact-us",
    },
    "cookie-policy": {
        title: "Cookie policy",
        description: "Cookie policy details have not been provided in this project. Please contact OpenMarket for current information about site storage and preferences.",
        action: "Contact support",
        destination: "/contact-us",
    },
};

export default function InformationPage() {
    const { pathname } = useLocation();
    const page = informationPages[pathname.slice(1)];

    if (!page) {
        return (
            <main className="mx-auto max-w-3xl px-6 py-20 text-center">
                <h1 className="text-3xl font-bold text-primary">Page not found</h1>
                <Link className="mt-6 inline-block font-semibold text-primary-background hover:underline" to="/">
                    Return home
                </Link>
            </main>
        );
    }

    return (
        <main className="mx-auto min-h-[50vh] w-full max-w-4xl px-6 py-16">
            <div className="rounded-2xl border border-border bg-white p-8 shadow-sm sm:p-12">
                <p className="text-sm font-bold uppercase tracking-widest text-primary-background">OpenMarket information</p>
                <h1 className="mt-3 text-4xl font-black tracking-tight text-primary">{page.title}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-secondary">{page.description}</p>
                <Link
                    className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-primary-background px-6 font-bold text-white transition-colors hover:bg-primary-background/90"
                    to={page.destination}
                >
                    {page.action}
                </Link>
            </div>
        </main>
    );
}
