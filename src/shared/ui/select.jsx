export default function Select({ label, options, placeholder, className = "", ...props }) {
    return (
        <label className={`flex w-full flex-col gap-1.5 ${className}`}>
            {label && <span className="text-sm font-medium text-primary">{label}</span>}
            <select
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-primary focus:border-primary-background focus:outline-none focus:ring-2 focus:ring-primary-background/20"
                {...props}
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}
                {options.map((option) => {
                    const { value, label: optionLabel } =
                        typeof option === "string" ? { value: option, label: option } : option;
                    return (
                        <option key={value} value={value}>
                            {optionLabel}
                        </option>
                    );
                })}
            </select>
        </label>
    );
}
