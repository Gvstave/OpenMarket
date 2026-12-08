import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../../shared/ui/button";
import CategoriesCard from "../../shared/ui/categories-card";
import LoginHeader from "../../shared/ui/login-header";
import { useAuth } from "../../context/auth-context";
import { usePageMeta } from "../../lib/use-page-meta";
import { CATEGORY_LIST } from "../../utils/category_list";

export default function SetBuyerProfile() {
    usePageMeta("Choose your interests");
    const navigate = useNavigate();
    const { user, updateProfile } = useAuth();
    const [selected, setSelected] = useState(user?.preferences ?? []);
    const [saving, setSaving] = useState(false);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const toggle = (name) =>
        setSelected((current) => (current.includes(name) ? current.filter((item) => item !== name) : [...current, name]));

    const handleDone = async () => {
        setSaving(true);
        try {
            await updateProfile({ preferences: selected });
            navigate("/");
        } catch (error) {
            toast.error(error.message);
            setSaving(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-background-light">
            <LoginHeader />
            <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-8 px-4 py-10">
                <div>
                    <h1 className="text-3xl font-bold text-primary">What do you shop for?</h1>
                    <p className="mt-2 max-w-xl text-secondary">
                        Pick the categories you are interested in. They are used to show matching products on your home page. You can skip this.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {CATEGORY_LIST.map((category) => (
                        <CategoriesCard
                            key={category.name}
                            label={category.name}
                            icon={category.icon}
                            bgColor={category.bgColor}
                            textColor={category.textColor}
                            selected={selected.includes(category.name)}
                            onToggle={() => toggle(category.name)}
                        />
                    ))}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button variant="secondary" onClick={() => navigate("/")}>Skip for now</Button>
                    <Button onClick={handleDone} disabled={saving || selected.length === 0}>
                        {saving ? "Saving..." : "Save and continue"}
                    </Button>
                </div>
            </main>
        </div>
    );
}
