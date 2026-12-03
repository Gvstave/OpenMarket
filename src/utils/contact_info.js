export const SUPPORT_EMAIL = "ilungagustave73@gmail.com";
const WHATSAPP_PHONE = "+260 774 842846";
const WHATSAPP_NUMBER = WHATSAPP_PHONE.replace(/\D/g, "");

export const createWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const contactInfo = [
  {
    id: 1,
    icon: "mail",
    title: "Email us",
    type: "email",
    label: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
    note: "We usually reply within 24 hours.",
  },
  {
    id: 2,
    icon: "chat",
    title: "WhatsApp us",
    type: "whatsapp",
    label: WHATSAPP_PHONE,
    href: createWhatsAppUrl("Hello OpenMarket, I would like to get in touch."),
    note: "Message us about orders, accounts, or selling.",
  },
  {
    id: 3,
    icon: "location_on",
    title: "Headquarters",
    type: "address",
    label: "123 Market Street",
    location: "Lusaka, Zambia",
  },
];
