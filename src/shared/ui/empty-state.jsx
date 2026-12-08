export default function EmptyState({ icon = "inbox", title, message, children }) {
    return (
        <div className="rounded-lg border border-border bg-white px-6 py-14 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300" aria-hidden="true">{icon}</span>
            <p className="mt-2 font-semibold text-primary">{title}</p>
            {message && <p className="mx-auto mt-1 max-w-md text-sm text-secondary">{message}</p>}
            {children && <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div>}
        </div>
    );
}
