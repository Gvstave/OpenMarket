import { useMemo, useState } from "react";
import Button from "../shared/ui/button";
import FAQAccordion from "../shared/ui/faq-accordion";
import { FAQITEMS } from "../utils/faq_items";
import { usePageMeta } from "../lib/use-page-meta";

export default function HelpCenter() {
    usePageMeta("Help center");
    const [query, setQuery] = useState("");

    const items = useMemo(() => {
        const needle = query.trim().toLowerCase();
        if (!needle) return FAQITEMS;
        return FAQITEMS.filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(needle));
    }, [query]);

    return (
        <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
            <h1 className="text-4xl font-bold text-primary">Help center</h1>
            <p className="mt-2 text-lg text-secondary">Answers to the questions we hear most.</p>

            <input
                type="search"
                aria-label="Search help articles"
                placeholder="Search help"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="mt-6 h-11 w-full rounded-lg border border-border bg-white px-3 focus:border-primary-background focus:outline-none focus:ring-2 focus:ring-primary-background/20"
            />

            <div className="mt-6 rounded-lg border border-border bg-white px-5">
                {items.length ? (
                    <FAQAccordion items={items} />
                ) : (
                    <p className="py-8 text-center text-secondary">Nothing matches that search.</p>
                )}
            </div>

            <div className="mt-10 rounded-lg bg-slate-100 p-6 text-center">
                <p className="font-semibold text-primary">Did not find your answer?</p>
                <Button to="/contact-us" className="mt-3">Contact us</Button>
            </div>
        </div>
    );
}
