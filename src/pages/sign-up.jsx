import { useState } from "react";
import { SignUp as ClerkSignUp } from "@clerk/react";
import LoginHeader from "../shared/ui/login-header";
import buyer from "../assets/images/buyer.png";
import seller from "../assets/images/seller.png";
import Card from "../shared/ui/participant-card";
import { useSearchParams } from "react-router-dom";
import AuthSetupNotice from "../shared/auth-setup-notice";

export default function SignUp() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedParticipant, setSelectedParticipant] = useState(
        searchParams.get("participant") === "seller" ? "seller" : "buyer"
    );
    const isClerkConfigured = Boolean(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim());

    const selectParticipant = (participant) => {
        setSelectedParticipant(participant);
        setSearchParams({ participant });
    };

    return (
        <div className="bg-background-light text-primary min-h-screen flex flex-col">
            <LoginHeader />
            <main className="flex-1 flex flex-col items-center py-10 px-4">
                <div className="max-w-240 w-full flex flex-col gap-8">
                    <div className="flex flex-wrap justify-between items-end gap-3 px-4">
                        <div className="flex min-w-72 flex-col gap-2">
                            <h1 className="text-4xl font-black font-display">Join openMarket</h1>
                            <p className="text-secondary text-lg">Choose how you want to participate in the marketplace.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
                        <Card
                            isSelected={selectedParticipant === "buyer"}
                            onClick={() => selectParticipant("buyer")}
                            image={buyer}
                            participant="Buyer"
                            description="Shop for unique items and track your orders"
                        />
                        <Card
                            isSelected={selectedParticipant === "seller"}
                            onClick={() => selectParticipant("seller")}
                            image={seller}
                            participant="Seller"
                            description="Start your business and reach millions of customers"
                        />
                    </div>
                    {isClerkConfigured ? (
                        <div className="mx-4 flex justify-center">
                            <ClerkSignUp
                                routing="path"
                                path="/sign-up"
                                signInUrl="/login"
                                unsafeMetadata={{ participant: selectedParticipant }}
                                forceRedirectUrl={selectedParticipant === "seller" ? "/set-seller-profile" : "/set-buyer-profile"}
                            />
                        </div>
                    ) : <AuthSetupNotice />}
                </div>
            </main>
        </div>
    );
}

