const PriceInput = ({ id, label, placeholder, value, onChange }) => (
    <label htmlFor={id} className="flex w-full items-center gap-2 rounded-lg border border-border bg-white px-2 py-2">
        <span className="text-xs text-secondary">{label}</span>
        <input
            id={id}
            type="number"
            min={0}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="no-spinner w-full border-none bg-transparent text-sm font-medium text-primary outline-none"
        />
    </label>
);

const PriceRange = ({ min, max, onChange }) => {
    return (
        <div>
            <h3 className="mb-3 font-semibold text-primary">Price</h3>
            <div className="flex items-center gap-2">
                <PriceInput id="price-min" label="Min" placeholder="0" value={min} onChange={(event) => onChange("min", event.target.value)} />
                <span className="text-secondary">-</span>
                <PriceInput id="price-max" label="Max" placeholder="Any" value={max} onChange={(event) => onChange("max", event.target.value)} />
            </div>
        </div>
    );
};

export default PriceRange;
