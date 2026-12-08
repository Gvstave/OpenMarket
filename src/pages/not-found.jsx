import Button from "../shared/ui/button";
import { usePageMeta } from "../lib/use-page-meta";

export default function NotFound({ title = "Page not found", message = "The page you are looking for does not exist or has moved." }) {
    usePageMeta("Page not found");
    return (
        <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
            <h1 className="text-2xl font-bold text-primary">{title}</h1>
            <p className="mt-2 text-secondary">{message}</p>
            <div className="mt-6 flex gap-3">
                <Button to="/">Go home</Button>
                <Button to="/search" variant="outline">Browse products</Button>
            </div>
        </div>
    );
}
