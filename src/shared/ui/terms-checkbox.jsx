import { Link } from "react-router-dom";

export default function TermsCheckbox({ checked, onChange }) {
    return (
        <label className="flex items-start gap-3 text-sm text-secondary">
            <input
                type="checkbox"
                checked={checked}
                onChange={(event) => onChange(event.target.checked)}
                required
                className="mt-0.5 size-4 shrink-0 accent-primary-background"
            />
            <span>
                I agree to the{" "}
                <Link to="/terms" target="_blank" className="font-medium text-primary-background hover:underline">Terms of use</Link>{" "}
                and the{" "}
                <Link to="/privacy" target="_blank" className="font-medium text-primary-background hover:underline">Privacy policy</Link>.
            </span>
        </label>
    );
}
