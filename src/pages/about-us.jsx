import CallToActionSection from "../shared/ui/call-to-action-section";
import { missionItems } from "../utils/mission_items";
import { usePageMeta } from "../lib/use-page-meta";

export default function AboutUs() {
    usePageMeta("About us");
    return (
        <div>
            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
                <h1 className="text-4xl font-bold text-primary">About OpenMarket</h1>
                <p className="mt-4 text-lg leading-relaxed text-secondary">
                    OpenMarket is an online marketplace for independent sellers. Sellers set up a shop, list their
                    products and set their own prices. Buyers search one catalogue instead of visiting many separate
                    sites.
                </p>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    {missionItems.map((item) => (
                        <div key={item.id} className="rounded-lg border border-border bg-white p-6">
                            <span aria-hidden="true" className="material-symbols-outlined text-primary-background">{item.icon}</span>
                            <h2 className="mt-3 text-lg font-semibold text-primary">{item.title}</h2>
                            <p className="mt-1 text-secondary">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
            <CallToActionSection
                title="Start selling or start shopping"
                description="An account is free and takes about a minute."
                primaryAction={{ label: "Create an account", to: "/sign-up" }}
                secondaryAction={{ label: "Browse products", to: "/search" }}
            />
        </div>
    );
}
