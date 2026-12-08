export default function ContactCard({ icon, title, children }) {
    return (
        <div className="flex items-start gap-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-background/10 text-primary-background">
                <span aria-hidden="true" className="material-symbols-outlined">{icon}</span>
            </span>
            <div>
                <p className="text-sm text-secondary">{title}</p>
                {children}
            </div>
        </div>
    );
}
