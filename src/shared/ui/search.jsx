import Button from "./button";

const Search = ({
    value,
    onChange,
    onSubmit,
    placeholder = "Search products, categories or sellers",
    showButton = true,
    className = "",
}) => {
    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit?.(value);
    };

    return (
        <form
            role="search"
            onSubmit={handleSubmit}
            className={`flex h-10 w-full items-center gap-2 rounded-lg border border-border bg-white pl-3 pr-1 focus-within:border-primary-background focus-within:ring-2 focus-within:ring-primary-background/20 ${className}`}
        >
            <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-secondary">search</span>
            <input
                type="search"
                aria-label="Search"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="h-full w-full bg-transparent text-sm text-primary outline-none placeholder:text-secondary/70"
            />
            {showButton && (
                <Button type="submit" size="sm" className="h-8">
                    Search
                </Button>
            )}
        </form>
    );
};

export default Search;
