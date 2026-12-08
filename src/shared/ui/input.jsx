import { useId, useState } from "react";

export default function Input({ label, hint, type = "text", password = false, className = "", ...props }) {
    const id = useId();
    const [shown, setShown] = useState(false);
    const inputType = password ? (shown ? "text" : "password") : type;

    return (
        <div className={`flex w-full flex-col gap-1.5 ${className}`}>
            <label htmlFor={id} className="text-sm font-medium text-primary">
                {label}
                {hint && <span className="font-normal text-secondary"> {hint}</span>}
            </label>
            <div className="relative">
                <input
                    id={id}
                    type={inputType}
                    className={`h-11 w-full rounded-lg border border-border bg-white px-3 text-primary placeholder:text-secondary/70 focus:border-primary-background focus:outline-none focus:ring-2 focus:ring-primary-background/20 disabled:bg-slate-50 ${password ? "pr-11" : ""}`}
                    {...props}
                />
                {password && (
                    <button
                        type="button"
                        onClick={() => setShown((current) => !current)}
                        aria-label={shown ? "Hide password" : "Show password"}
                        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-secondary hover:text-primary"
                    >
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                            {shown ? "visibility_off" : "visibility"}
                        </span>
                    </button>
                )}
            </div>
        </div>
    );
}
