import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../shared/ui/button";
import Input from "../shared/ui/input";
import Select from "../shared/ui/select";
import TextArea from "../shared/ui/text-area";
import { useAuth } from "../context/auth-context";
import { useWanted } from "../context/wanted-context";
import { usePageMeta } from "../lib/use-page-meta";
import { CATEGORY_NAMES } from "../utils/category_list";
import { CURRENCY_CODE } from "../utils/format";
import { isValidPhone } from "../utils/whatsapp";

export default function WantedNew() {
    usePageMeta("Post a request");
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addPost } = useWanted();
    const [form, setForm] = useState({ title: "", description: "", category: "", budget: "", location: "", whatsapp: "" });
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");

    const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");
        if (!isValidPhone(form.whatsapp)) {
            setError("Enter a valid WhatsApp number, for example 0977 123 456.");
            return;
        }
        try {
            addPost(form, user);
            toast.success("Your request is posted");
            navigate("/wanted");
        } catch (submitError) {
            setError(submitError.message);
        }
    };

    return (
        <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
            <h1 className="text-3xl font-bold text-primary">Post a request</h1>
            <p className="mt-1 text-secondary">Describe what you are looking for. Sellers who can help will message you on WhatsApp.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-lg border border-border bg-white p-6">
                <Input label="What do you need?" placeholder="e.g. Used 32 inch TV" maxLength={80} value={form.title} onChange={update("title")} required />
                <TextArea label="Details" placeholder="Condition, size, brand, anything that helps a seller know if they have it" value={form.description} onChange={update("description")} required />
                <div className="grid gap-5 sm:grid-cols-2">
                    <Select label="Category" options={[{ value: "", label: "Not sure" }, ...CATEGORY_NAMES]} value={form.category} onChange={update("category")} />
                    <Input label={`Budget (${CURRENCY_CODE})`} hint="(optional)" type="number" min="1" step="1" value={form.budget} onChange={update("budget")} />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                    <Input label="Where are you?" placeholder="e.g. Kabwe" maxLength={60} value={form.location} onChange={update("location")} />
                    <Input label="Your WhatsApp number" type="tel" autoComplete="tel" placeholder="0977 123 456" value={form.whatsapp} onChange={update("whatsapp")} required />
                </div>
                <label className="flex items-start gap-3 text-sm text-secondary">
                    <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} required className="mt-0.5 size-4 shrink-0 accent-primary-background" />
                    <span>I understand that signed-in people who respond to my request will be able to message me on this number.</span>
                </label>
                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                <div className="flex gap-3">
                    <Button type="submit">Post request</Button>
                    <Button variant="secondary" onClick={() => navigate("/wanted")}>Cancel</Button>
                </div>
            </form>
        </div>
    );
}
