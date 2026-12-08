export default function RegionCard({ title, description, icon, selected, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex flex-col gap-3 rounded-lg border-2 p-4 text-left transition-colors ${
        selected ? "border-primary-background bg-primary-background/5" : "border-border hover:border-primary-background/50"
      }`}
    >
      <div className="flex items-start justify-between">
        <span aria-hidden="true" className={`material-symbols-outlined text-2xl ${selected ? "text-primary-background" : "text-secondary"}`}>
          {icon}
        </span>
        <span
          className={`size-5 rounded-full ${selected ? "border-4 border-primary-background bg-white" : "border border-border"}`}
        />
      </div>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-secondary">{description}</p>
      </div>
    </button>
  );
}
