import Input from "../../shared/ui/input";
import Button from "../../shared/ui/button";
import TextArea from "../../shared/ui/text-area";
import { createWhatsAppUrl } from "../../utils/contact_info";

export default function ContactForm() {
    const handleSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const topic = formData.get("topic");
        const message = [
            `OpenMarket support request: ${topic}`,
            `Name: ${formData.get("name")}`,
            `Email: ${formData.get("email")}`,
            `Order ID: ${formData.get("orderId") || "Not provided"}`,
            "",
            formData.get("message"),
        ].join("\n");

        window.location.assign(createWhatsAppUrl(message));
    };

    return (
        <div
            className="rounded-lg border border-border p-6 lg:p-10 shadow-sm h-full">
            <h2
                className="text-primary text-[22px] font-bold leading-tight tracking-[-0.015em] pb-2">
                Send us a message</h2>
            <p className="text-secondary mb-8">Fill out the form below to open a prefilled WhatsApp message.</p>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <label className="flex flex-col flex-1 mt-2">
                    <p className="text-primary text-base font-medium leading-normal pb-2">
                        Topic</p>
                    <div className="relative">
                        <select
                            name="topic"
                            required
                            defaultValue=""
                            className="form-select w-full rounded-lg border border-border text-primary h-14 px-4 pr-10 appearance-none focus:border-primary-background focus:ring-0">
                            <option disabled value="">Select a topic</option>
                            <option value="order">Order Issue</option>
                            <option value="selling">Selling Inquiry</option>
                            <option value="tech">Technical Support</option>
                            <option value="general">General Question</option>
                        </select>
                        <div
                            className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            <span className="material-symbols-outlined">expand_more</span>
                        </div>
                    </div>
                </label>
                <div className="flex flex-col md:flex-row gap-6 mt-2">
                    <Input label={"Full Name"} name="name" type="text" placeholder={"Enter your name"} autoComplete="name" />
                    <Input label={"Email Address"} name="email" type="email" placeholder={"you@example.com"} autoComplete="email" />
                </div>
                <div className="flex flex-col gap-1 mt-2">
                    <Input label={"Order ID (Optional)"} name="orderId" placeholder={"#ORD-1234"} type="text" required={false} />
                </div>
                <div>
                    <TextArea label={"Message"} name="message" required placeholder={"Please describe your issue..."} />
                </div>
                <div>
                    <Button
                        className="mt-2 w-full"
                        type="submit" variant="primary">
                        <span className="truncate">Continue in WhatsApp</span>
                    </Button>
                </div>
            </form>
        </div>
    );
}

