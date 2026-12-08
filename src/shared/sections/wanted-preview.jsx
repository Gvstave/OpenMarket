import { Link } from "react-router-dom";
import Button from "../ui/button";
import WantedCard from "../../features/wanted/wanted-card";
import { useWanted } from "../../context/wanted-context";

export default function WantedPreview() {
    const { activePosts } = useWanted();
    const latest = activePosts.slice(0, 2);

    return (
        <section className="rounded-lg bg-slate-50 p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-2xl font-bold text-primary">Looking for something?</h2>
                    <p className="mt-1 text-sm text-secondary">Post what you need and sellers will message you, or see what others are asking for.</p>
                </div>
                <div className="flex items-center gap-4">
                    {latest.length > 0 && (
                        <Link to="/wanted" className="text-sm font-semibold text-primary-background hover:underline">See all requests</Link>
                    )}
                    <Button to="/wanted/new">Post a request</Button>
                </div>
            </div>
            {latest.length > 0 && (
                <div className="grid gap-4 md:grid-cols-2">
                    {latest.map((post) => (
                        <WantedCard key={post.id} post={post} />
                    ))}
                </div>
            )}
        </section>
    );
}
