import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../shared/ui/button";
import Input from "../../shared/ui/input";
import TermsCheckbox from "../../shared/ui/terms-checkbox";
import { useAuth } from "../../context/auth-context";
import { validatePassword } from "../../utils/validators";

export default function BuyerSignUp() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        const passwordProblem = validatePassword(form.password);
        if (passwordProblem) {
            setError(passwordProblem);
            return;
        }

        setSubmitting(true);
        try {
            await register({ role: "buyer", ...form });
            navigate("/set-buyer-profile");
        } catch (registerError) {
            setError(registerError.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="rounded-lg border border-border bg-white p-6 sm:p-8">
            <h2 className="mb-6 border-b border-border pb-4 text-xl font-bold text-primary">Buyer account</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
                <Input label="Full name" autoComplete="name" value={form.name} onChange={update("name")} required />
                <Input label="Email" type="email" autoComplete="email" value={form.email} onChange={update("email")} required />
                <Input label="Password" password autoComplete="new-password" hint="(8+ characters, letters and a number)" value={form.password} onChange={update("password")} required />
                <TermsCheckbox checked={agreed} onChange={setAgreed} />
                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                <Button type="submit" size="lg" disabled={submitting} className="w-full">
                    {submitting ? "Creating account..." : "Create account"}
                </Button>
            </form>
        </div>
    )
}
