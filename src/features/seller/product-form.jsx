import { useRef, useState } from "react";
import Button from "../../shared/ui/button";
import Input from "../../shared/ui/input";
import Select from "../../shared/ui/select";
import TextArea from "../../shared/ui/text-area";
import { CLOUD_UPLOADS, uploadImage } from "../../lib/image";
import { CATEGORY_NAMES } from "../../utils/category_list";
import { CURRENCY_CODE } from "../../utils/format";

const MAX_PHOTOS = 4;

const EMPTY_FORM = {
    name: "",
    category: "",
    price: "",
    originalPrice: "",
    stock: "",
    description: "",
    features: "",
};

const fromProduct = (product) => ({
    name: product.name,
    category: product.category,
    price: String(product.price),
    originalPrice: product.originalPrice ? String(product.originalPrice) : "",
    stock: product.stock == null ? "" : String(product.stock),
    description: product.description,
    features: (product.features ?? []).join("\n"),
});

// Used both to add a product and (with `product`) to edit one. `onSubmit` may throw to show an error.
export default function ProductForm({ product, onSubmit, onCancel }) {
    const editing = Boolean(product);
    const [form, setForm] = useState(product ? fromProduct(product) : EMPTY_FORM);
    const [images, setImages] = useState(product?.images ?? []);
    const [error, setError] = useState("");
    const [uploading, setUploading] = useState(false);
    const fileInput = useRef(null);

    const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

    const handleFiles = async (event) => {
        const files = Array.from(event.target.files ?? []).slice(0, MAX_PHOTOS - images.length);
        if (!files.length) return;
        setUploading(true);
        setError("");
        try {
            const uploaded = [];
            for (const file of files) {
                uploaded.push(await uploadImage(file));
            }
            setImages((current) => [...current, ...uploaded]);
        } catch (uploadError) {
            setError(uploadError.message);
        } finally {
            setUploading(false);
            if (fileInput.current) fileInput.current.value = "";
        }
    };

    const removeImage = (index) => setImages((current) => current.filter((_, position) => position !== index));

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        if (!images.length) {
            setError("Add at least one product photo.");
            return;
        }
        if (form.originalPrice && Number(form.originalPrice) <= Number(form.price)) {
            setError("The original price must be higher than the current price, or left empty.");
            return;
        }
        if (form.stock !== "" && (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0)) {
            setError("Stock must be a whole number, 0 or more.");
            return;
        }

        try {
            onSubmit({
                ...form,
                images,
                features: form.features.split("\n").map((line) => line.trim()).filter(Boolean),
            });
        } catch (submitError) {
            setError(submitError.message);
            return;
        }

        if (!editing) {
            setForm(EMPTY_FORM);
            setImages([]);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-border bg-white p-6">
            <h2 className="text-xl font-bold text-primary">{editing ? "Edit product" : "Add a product"}</h2>

            <Input label="Product name" value={form.name} onChange={update("name")} maxLength={90} required />

            <div className="grid gap-5 sm:grid-cols-2">
                <Select label="Category" placeholder="Select" options={CATEGORY_NAMES} value={form.category} onChange={update("category")} required />
                <Input label="In stock" hint="(leave empty if you do not count)" type="number" min="0" step="1" value={form.stock} onChange={update("stock")} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
                <Input label={`Price (${CURRENCY_CODE})`} type="number" min="0.01" step="0.01" value={form.price} onChange={update("price")} required />
                <Input label={`Original price (${CURRENCY_CODE})`} hint="(optional, shows a discount)" type="number" min="0.01" step="0.01" value={form.originalPrice} onChange={update("originalPrice")} />
            </div>

            <div>
                <span className="mb-1.5 block text-sm font-medium text-primary">Photos <span className="font-normal text-secondary">(up to {MAX_PHOTOS})</span></span>
                <div className="flex flex-wrap items-center gap-3">
                    {images.map((image, index) => (
                        <div key={`${index}-${image.slice(-20)}`} className="relative size-24 overflow-hidden rounded-lg border border-border">
                            <img src={image} alt={`Product photo ${index + 1}`} className="h-full w-full object-cover" />
                            <button
                                type="button"
                                aria-label={`Remove photo ${index + 1}`}
                                onClick={() => removeImage(index)}
                                className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-black/60 text-white"
                            >
                                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">close</span>
                            </button>
                        </div>
                    ))}
                    {images.length < MAX_PHOTOS && (
                        <button
                            type="button"
                            disabled={uploading}
                            onClick={() => fileInput.current?.click()}
                            className="flex size-24 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border bg-slate-50 text-xs text-secondary hover:bg-slate-100 disabled:opacity-60"
                        >
                            <span className="material-symbols-outlined text-2xl" aria-hidden="true">add_a_photo</span>
                            {uploading ? "Uploading..." : "Add photo"}
                        </button>
                    )}
                    <input ref={fileInput} type="file" accept="image/*" multiple onChange={handleFiles} className="hidden" aria-label="Choose photos" />
                </div>
                {!CLOUD_UPLOADS && (
                    <p className="mt-2 text-xs text-secondary">
                        Photos are stored in this browser only. Set up image storage (see README) before launching.
                    </p>
                )}
            </div>

            <TextArea label="Description" value={form.description} onChange={update("description")} required />
            <TextArea label="Key features" hint="(one per line, optional)" value={form.features} onChange={update("features")} rows={3} maxLength={400} />

            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            <div className="flex gap-3">
                <Button type="submit" disabled={uploading}>{editing ? "Save changes" : "List product"}</Button>
                {editing && <Button variant="secondary" onClick={onCancel}>Cancel</Button>}
            </div>
        </form>
    );
}
