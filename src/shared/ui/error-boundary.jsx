import { Component } from "react";

export default class ErrorBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error, info) {
        console.error("Unhandled error:", error, info.componentStack);
    }

    render() {
        if (!this.state.failed) {
            return this.props.children;
        }

        return (
            <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-4 text-center">
                <h1 className="text-2xl font-bold text-primary">Something went wrong</h1>
                <p className="mt-2 text-secondary">The page hit an unexpected problem. Reloading usually fixes it.</p>
                <div className="mt-6 flex gap-3">
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="h-11 rounded-lg bg-primary-background px-5 text-sm font-semibold text-white"
                    >
                        Reload page
                    </button>
                    <a href="/" className="flex h-11 items-center rounded-lg border border-border px-5 text-sm font-semibold text-primary">
                        Go home
                    </a>
                </div>
            </div>
        );
    }
}
