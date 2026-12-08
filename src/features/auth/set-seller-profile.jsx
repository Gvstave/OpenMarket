import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import LoginHeader from "../../shared/ui/login-header";
import Button from "../../shared/ui/button";
import Input from "../../shared/ui/input";
import RegionCard from "../../shared/ui/region-card";
import AudienceCard from "../../shared/ui/audience-card";
import Select from "../../shared/ui/select";
import TextArea from "../../shared/ui/text-area";
import { useAuth } from "../../context/auth-context";
import { useCatalog } from "../../context/catalog-context";
import { uploadImage } from "../../lib/image";
import { usePageMeta } from "../../lib/use-page-meta";
import { CATEGORY_NAMES } from "../../utils/category_list";
import { formatPhone, isValidPhone, normalizePhone } from "../../utils/whatsapp";

const REGIONS = [
    { value: "local", title: "Local", description: "Within my city", icon: "location_city" },
    { value: "national", title: "National", description: "Anywhere in Zambia", icon: "map" },
    { value: "international", title: "International", description: "Outside Zambia", icon: "public" },
];

export default function SetSellerProfile() {
    usePageMeta("Shop profile");
    const navigate = useNavigate();
    const { user } = useAuth();
    const { shops, saveShop } = useCatalog();
    const saved = shops.find((shop) => shop.ownerId === user?.id) ?? {};

    const [logo, setLogo] = useState(saved.logo ?? "");
    const [description, setDescription] = useState(saved.description ?? "");
    const [category, setCategory] = useState(saved.category ?? "");
    const [audience, setAudience] = useState(saved.audience ?? "retail");
    const [region, setRegion] = useState(saved.region ?? "local");
    const [whatsapp, setWhatsapp] = useState(saved.whatsapp ? formatPhone(saved.whatsapp) : "");
    const [busy, setBusy] = useState(false);
    const fileInput = useRef(null);

    if (!user) {
        return <Navigate to="/login" replace />;
    }
    if (user.role !== "seller") {
        return <Navigate to="/" replace />;
    }

    const handleFile = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setBusy(true);
        try {
            setLogo(await uploadImage(file, { maxSize: 400 }));
        } catch (error) {
            toast.error(error.message);
        } finally {
            setBusy(false);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!isValidPhone(whatsapp)) {
            toast.error("Enter a valid WhatsApp number.");
            return;
        }
        try {
            saveShop({
                ownerId: user.id,
                name: user.shopName,
                whatsapp: normalizePhone(whatsapp),
                logo,
                description: description.trim(),
                category,
                audience,
                region,
            });
            toast.success("Shop profile saved");
            navigate("/sell");
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="min-h-screen bg-background-light text-primary">
            <LoginHeader />
            <form onSubmit={handleSubmit} className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
                <div>
                    <h1 className="text-3xl font-bold">Shop profile</h1>
                    <p className="mt-1 text-secondary">This is what buyers see on your shop page.</p>
                </div>

                <section className="rounded-lg border border-border bg-white p-6">
                    <h2 className="mb-4 text-lg font-bold">Logo and description</h2>
                    <div className="mb-6 flex items-center gap-5">
                        <div className="flex size-24 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-slate-50">
                            {logo ? (
                                <img src={logo} alt="Shop logo preview" className="h-full w-full object-cover" />
                            ) : (
                                <span className="material-symbols-outlined text-3xl text-slate-300" aria-hidden="true">storefront</span>
                            )}
                        </div>
                        <div>
                            <Button variant="outline" disabled={busy} onClick={() => fileInput.current?.click()}>
                                {busy ? "Uploading..." : logo ? "Change logo" : "Upload logo"}
                            </Button>
                            <p className="mt-1 text-xs text-secondary">Square PNG or JPG works best.</p>
                            <input ref={fileInput} type="file" accept="image/*" onChange={handleFile} className="hidden" />
                        </div>
                    </div>
                    <TextArea
                        label="Shop description"
                        placeholder="What do you sell?"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        maxLength={400}
                    />
                </section>

                <section className="rounded-lg border border-border bg-white p-6">
                    <h2 className="mb-4 text-lg font-bold">Contact and business details</h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        <Input label="WhatsApp number" hint="(buyers message you here)" type="tel" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} required />
                        <Select label="Main category" placeholder="Select a category" options={CATEGORY_NAMES} value={category} onChange={(event) => setCategory(event.target.value)} />
                    </div>
                    <div className="mt-6">
                        <span className="mb-1.5 block text-sm font-medium">Who do you sell to?</span>
                        <div className="flex flex-col gap-2 sm:flex-row">
                            <AudienceCard title="Retail" selected={audience === "retail"} onSelect={() => setAudience("retail")} />
                            <AudienceCard title="Wholesale" selected={audience === "wholesale"} onSelect={() => setAudience("wholesale")} />
                        </div>
                    </div>
                    <span className="mb-1.5 mt-6 block text-sm font-medium">Where do you deliver?</span>
                    <div className="grid gap-3 sm:grid-cols-3">
                        {REGIONS.map((entry) => (
                            <RegionCard key={entry.value} {...entry} selected={region === entry.value} onSelect={() => setRegion(entry.value)} />
                        ))}
                    </div>
                </section>

                <div className="flex gap-3">
                    <Button type="submit" size="lg" disabled={busy}>Save profile</Button>
                    <Button variant="secondary" size="lg" onClick={() => navigate("/sell")}>Skip for now</Button>
                </div>
            </form>
        </div>
    );
}
