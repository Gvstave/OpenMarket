export default function AccordionItem({ question, answer }) {
  return (
    <details className="group py-4">
      <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium text-primary">
        <span>{question}</span>
        <span aria-hidden="true" className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-secondary">{answer}</p>
    </details>
  );
}
