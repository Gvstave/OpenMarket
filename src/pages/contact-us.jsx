import ContactCard from "../features/contact/contact-card";
import ContactForm from "../features/contact/contact-form";
import FAQAccordion from "../shared/ui/faq-accordion";
import { contactInfo } from "../utils/contact_info";
import { FAQITEMS } from "../utils/faq_items";
import { usePageMeta } from "../lib/use-page-meta";

export default function ContactUs() {
    usePageMeta("Contact us");
    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-primary">Contact us</h1>
            <p className="mt-2 max-w-2xl text-lg text-secondary">
                Questions about an order, your account or selling? Send a message or use the details below.
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
                <div className="flex flex-col gap-8 lg:col-span-5">
                    <div className="rounded-lg border border-border bg-white p-6">
                        <h2 className="mb-5 text-lg font-bold text-primary">Details</h2>
                        <div className="flex flex-col gap-5">
                            {contactInfo.map((info) => (
                                <ContactCard key={info.id} icon={info.icon} title={info.title}>
                                    {info.href ? (
                                        <a className="font-semibold text-primary hover:text-primary-background" href={info.href}>
                                            {info.label}
                                        </a>
                                    ) : (
                                        <p className="font-semibold text-primary">{info.label}</p>
                                    )}
                                    {info.note && <p className="mt-0.5 text-xs text-secondary">{info.note}</p>}
                                </ContactCard>
                            ))}
                        </div>
                    </div>
                    <div className="rounded-lg border border-border bg-white p-6">
                        <h2 className="mb-2 text-lg font-bold text-primary">Common questions</h2>
                        <FAQAccordion items={FAQITEMS} />
                    </div>
                </div>
                <div className="lg:col-span-7">
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}
