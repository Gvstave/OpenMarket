import { useState } from "react";
import toast from "react-hot-toast";
import Input from "../../shared/ui/input";
import Button from "../../shared/ui/button";
import Select from "../../shared/ui/select";
import TextArea from "../../shared/ui/text-area";
import { useAuth } from "../../context/auth-context";
import { sendContactMessage } from "../../services/contact";

const TOPICS = [
    { value: "order", label: "Order issue" },
    { value: "selling", label: "Selling question" },
    { value: "tech", label: "Technical problem" },
    { value: "general", label: "General question" },
];

export default function ContactForm() {
    const { user } = useAuth();
    const [form, setForm] = useState({
        topic: "",
        name: user?.name ?? "",
        email: user?.email ?? "",
        orderId: "",
        message: "",
    });
    const [sending, setSending] = useState(false);

    const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSending(true);
        try {
            await sendContactMessage(form);
            toast.success("Message sent. We will reply by email.");
            setForm((current) => ({ ...current, topic: "", orderId: "", message: "" }));
        } catch (error) {
            toast.error(error.message);
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="h-full rounded-lg border border-border bg-white p-6 lg:p-8">
            <h2 className="text-xl font-bold text-primary">Send us a message</h2>
            <p className="mb-6 mt-1 text-secondary">We reply by email.</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <Select label="Topic" placeholder="Select a topic" options={TOPICS} value={form.topic} onChange={update("topic")} required />
                <div className="flex flex-col gap-5 md:flex-row">
                    <Input label="Full name" autoComplete="name" value={form.name} onChange={update("name")} required />
                    <Input label="Email" type="email" autoComplete="email" value={form.email} onChange={update("email")} required />
                </div>
                <Input label="Order ID" hint="(optional)" value={form.orderId} onChange={update("orderId")} />
                <TextArea label="Message" value={form.message} onChange={update("message")} required />
                <Button type="submit" disabled={sending} className="w-full">
                    {sending ? "Sending..." : "Send message"}
                </Button>
            </form>
        </div>
    );
}
