import { useState } from "react";
import { Link } from "react-router-dom";
import LoginHeader from "../shared/ui/login-header";
import Card from "../shared/ui/participant-card";
import SellerSignUp from "../features/auth/seller-sign-up";
import BuyerSignUp from "../features/auth/buyer-sign-up";
import { usePageMeta } from "../lib/use-page-meta";

export default function SignUp() {
    usePageMeta("Create an account");
    const [selectedParticipant, setSelectedParticipant] = useState("buyer");

    return (
        <div className="flex min-h-screen flex-col bg-background-light">
            <LoginHeader />
            <main className="flex flex-1 flex-col items-center px-4 py-10">
                <div className="flex w-full max-w-3xl flex-col gap-8">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h1 className="text-3xl font-bold text-primary">Create an account</h1>
                            <p className="mt-1 text-secondary">Choose how you want to use OpenMarket.</p>
                        </div>
                        <Link to="/login" className="text-sm font-semibold text-primary-background hover:underline">
                            Already have an account? Sign in
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Card
                            isSelected={selectedParticipant === "buyer"}
                            onClick={() => setSelectedParticipant("buyer")}
                            icon="shopping_bag"
                            participant="Buyer"
                            description="Shop from independent sellers."
                        />
                        <Card
                            isSelected={selectedParticipant === "seller"}
                            onClick={() => setSelectedParticipant("seller")}
                            icon="storefront"
                            participant="Seller"
                            description="Open a shop and list products."
                        />
                    </div>
                    {selectedParticipant === "seller" ? <SellerSignUp /> : <BuyerSignUp />}
                </div>
            </main>
        </div>
    );
}
