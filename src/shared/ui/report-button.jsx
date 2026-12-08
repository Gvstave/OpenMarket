import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "./button";
import Select from "./select";
import { useAuth } from "../../context/auth-context";
import { REPORT_REASONS, submitReport } from "../../services/reports";

// type: "product" | "seller" | "wanted" | "review"
export default function ReportButton({ type, targetId, targetLabel }) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [open, setOpen] = useState(false);
    const [reason, setReason] = useState(REPORT_REASONS[0]);
    const [details, setDetails] = useState("");
    const [sending, setSending] = useState(false);

    const handleOpen = () => {
        if (!user) {
            toast("Sign in to report a problem.");
            navigate("/login", { state: { from: location.pathname + location.search } });
            return;
        }
        setOpen(true);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSending(true);
        try {
            await submitReport({ type, targetId: String(targetId), targetLabel, reason, details: details.trim(), reporterId: user.id });
            toast.success("Thanks. We will look into it.");
            setOpen(false);
            setDetails("");
        } catch (error) {
            toast.error(error.message);
        } finally {
            setSending(false);
        }
    };

    if (!open) {
        return (
            <button type="button" onClick={handleOpen} className="inline-flex items-center gap-1 text-xs text-secondary hover:text-red-600">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">flag</span>
                Report
            </button>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="mt-2 w-full max-w-sm space-y-3 rounded-lg border border-border bg-white p-4 text-left">
            <Select label="What is wrong?" options={REPORT_REASONS} value={reason} onChange={(event) => setReason(event.target.value)} />
            <label className="block text-sm font-medium text-primary">
                Details <span className="font-normal text-secondary">(optional)</span>
                <textarea
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    maxLength={400}
                    rows={3}
                    className="mt-1.5 w-full rounded-lg border border-border p-2 text-sm focus:border-primary-background focus:outline-none focus:ring-2 focus:ring-primary-background/20"
                />
            </label>
            <div className="flex gap-2">
                <Button type="submit" size="sm" disabled={sending}>{sending ? "Sending..." : "Send report"}</Button>
                <Button size="sm" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            </div>
        </form>
    );
}
