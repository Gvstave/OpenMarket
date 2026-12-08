import Select from "../../shared/ui/select";
import { SORT_OPTIONS } from "../../utils/product_filters";

export default function ResultsHeader({ title, count, sort, onSortChange }) {
    return (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-2xl font-bold text-primary">{title}</h1>
                <p className="mt-1 text-sm text-secondary">
                    {count} {count === 1 ? "product" : "products"}
                </p>
            </div>
            <div className="flex items-center gap-2 sm:w-60">
                <Select aria-label="Sort by" options={SORT_OPTIONS} value={sort} onChange={(event) => onSortChange(event.target.value)} />
            </div>
        </div>
    )
}
