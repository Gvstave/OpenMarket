export default function TextArea({ label, hint, value, onChange, maxLength = 500, rows = 5, ...props }) {
    return (
        <label className="flex w-full flex-col gap-1.5">
            <span className="text-sm font-medium text-primary">
                {label}
                {hint && <span className="font-normal text-secondary"> {hint}</span>}
            </span>
            <textarea
                rows={rows}
                maxLength={maxLength}
                value={value}
                onChange={onChange}
                className="w-full resize-y rounded-lg border border-border bg-white p-3 text-primary placeholder:text-secondary/70 focus:border-primary-background focus:outline-none focus:ring-2 focus:ring-primary-background/20"
                {...props}
            />
            <span className="text-right text-xs text-secondary">
                {value.length} / {maxLength}
            </span>
        </label>
    );
}
