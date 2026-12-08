import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../shared/ui/button";
import Input from "../../shared/ui/input";
import TermsCheckbox from "../../shared/ui/terms-checkbox";
import { useAuth } from "../../context/auth-context";
import { useCatalog } from "../../context/catalog-context";
import { API_ENABLED } from "../../services/api";
import { validatePassword } from "../../utils/validators";
import { isValidPhone, normalizePhone } from "../../utils/whatsapp";

export default function SellerSignUp() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { saveShop } = useCatalog();
    const [form, setForm] = useState({ shopName: "", whatsapp: "", tpin: "", email: "", password: "" });
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!isValidPhone(form.whatsapp)) {
            setError("Enter a valid WhatsApp number, for example 0977 123 456.");
            return;
        }
        const passwordProblem = validatePassword(form.password);
        if (passwordProblem) {
            setError(passwordProblem);
            return;
        }

        setSubmitting(true);
        try {
            const whatsapp = normalizePhone(form.whatsapp);
            const created = await register({ role: "seller", ...form, whatsapp });
            saveShop({ ownerId: created.id, name: created.shopName, whatsapp });
            navigate("/set-seller-profile");
        } catch (registerError) {
            setError(registerError.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="rounded-lg border border-border bg-white p-6 sm:p-8">
            <h2 className="mb-6 border-b border-border pb-4 text-xl font-bold text-primary">Seller account</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                    <Input label="Shop name" placeholder="e.g. Kabwe Crafts" value={form.shopName} onChange={update("shopName")} maxLength={60} required />
                    <Input label="WhatsApp number" hint="(buyers message you here)" type="tel" autoComplete="tel" placeholder="0977 123 456" value={form.whatsapp} onChange={update("whatsapp")} required />
                </div>
                <Input label="Business email" type="email" autoComplete="email" value={form.email} onChange={update("email")} required />
                <Input label="Password" password autoComplete="new-password" hint="(8+ characters, letters and a number)" value={form.password} onChange={update("password")} required />
                {API_ENABLED && (
                    <Input label="TPIN" hint="(optional, used only to verify your business)" placeholder="10 digits" inputMode="numeric" pattern="[0-9]{10}" title="A TPIN has 10 digits" value={form.tpin} onChange={update("tpin")} />
                )}
                <p className="text-xs text-secondary">Your WhatsApp number is shown to signed-in buyers who contact your shop.</p>
                <TermsCheckbox checked={agreed} onChange={setAgreed} />
                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                <Button type="submit" size="lg" disabled={submitting} className="w-full">
                    {submitting ? "Creating account..." : "Create seller account"}
                </Button>
            </form>
        </div>
    )
}
