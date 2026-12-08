export default function AudienceCard({ title, selected, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex h-12 flex-1 items-center justify-between rounded-lg border-2 px-4 text-left transition-colors ${
        selected ? "border-primary-background bg-primary-background/5" : "border-border hover:border-primary-background/50"
      }`}
    >
      <span className="text-sm font-semibold">{title}</span>
      <span
        className={`size-5 rounded-full ${selected ? "border-4 border-primary-background bg-white" : "border border-border"}`}
      />
    </button>
  );
}
