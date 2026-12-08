import { useMemo, useState } from "react";
import Button from "../shared/ui/button";
import EmptyState from "../shared/ui/empty-state";
import Select from "../shared/ui/select";
import WantedCard from "../features/wanted/wanted-card";
import { useWanted, WANTED_EXPIRY_DAYS } from "../context/wanted-context";
import { usePageMeta } from "../lib/use-page-meta";
import { CATEGORY_NAMES } from "../utils/category_list";

export default function Wanted() {
    usePageMeta("Wanted board", "See what buyers are looking for and offer it to them, or post what you need.");
    const { activePosts } = useWanted();
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");

    const visible = useMemo(() => {
        const needle = query.trim().toLowerCase();
        return activePosts.filter(
            (post) =>
                (!category || post.category === category) &&
                (!needle || `${post.title} ${post.description} ${post.location}`.toLowerCase().includes(needle))
        );
    }, [activePosts, query, category]);

    return (
        <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-primary">Wanted board</h1>
                    <p className="mt-1 max-w-xl text-secondary">
                        Buyers post what they are looking for. If you can supply it, message them on WhatsApp. Requests stay up for {WANTED_EXPIRY_DAYS} days.
                    </p>
                </div>
                <Button to="/wanted/new">Post a request</Button>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                    type="search"
                    aria-label="Search requests"
                    placeholder="Search requests"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="h-11 flex-1 rounded-lg border border-border bg-white px-3 focus:border-primary-background focus:outline-none focus:ring-2 focus:ring-primary-background/20"
                />
                <div className="sm:w-56">
                    <Select aria-label="Category" options={[{ value: "", label: "All categories" }, ...CATEGORY_NAMES]} value={category} onChange={(event) => setCategory(event.target.value)} />
                </div>
            </div>

            <div className="mt-6">
                {visible.length === 0 ? (
                    <EmptyState
                        icon="search"
                        title={activePosts.length ? "No requests match your search" : "No requests yet"}
                        message="Looking for something you cannot find? Post it and sellers can come to you."
                    >
                        <Button to="/wanted/new">Post a request</Button>
                    </EmptyState>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {visible.map((post) => (
                            <WantedCard key={post.id} post={post} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
