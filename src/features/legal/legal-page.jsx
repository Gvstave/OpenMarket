import { usePageMeta } from "../../lib/use-page-meta";

const LEGAL_UPDATED = "7 December 2026";

export default function LegalPage({ title, intro, sections }) {
    usePageMeta(title);

    return (
        <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
            <h1 className="text-4xl font-bold text-primary">{title}</h1>
            <p className="mt-2 text-sm text-secondary">Last updated {LEGAL_UPDATED}</p>
            <p className="mt-6 text-lg leading-relaxed text-secondary">{intro}</p>
            <div className="mt-8 space-y-8">
                {sections.map((section) => (
                    <section key={section.heading}>
                        <h2 className="text-xl font-semibold text-primary">{section.heading}</h2>
                        {section.paragraphs?.map((paragraph) => (
                            <p key={paragraph} className="mt-2 leading-relaxed text-secondary">{paragraph}</p>
                        ))}
                        {section.points && (
                            <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-secondary">
                                {section.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        )}
                    </section>
                ))}
            </div>
        </div>
    );
}
