import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/auth-context";
import { API_ENABLED } from "../../services/api";
import { resendVerification } from "../../services/auth";

// Only shown when the server reports that the signed-in user has not confirmed their email.
export default function VerifyEmailBanner() {
    const { user } = useAuth();
    const [sending, setSending] = useState(false);

    if (!API_ENABLED || !user || user.emailVerified !== false) {
        return null;
    }

    const handleResend = async () => {
        setSending(true);
        try {
            await resendVerification();
            toast.success("Verification email sent.");
        } catch (error) {
            toast.error(error.message);
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="bg-amber-50 px-4 py-2 text-center text-sm text-amber-900">
            Please confirm your email address ({user.email}).{" "}
            <button type="button" onClick={handleResend} disabled={sending} className="font-semibold underline disabled:opacity-60">
                Resend the email
            </button>
        </div>
    );
}
