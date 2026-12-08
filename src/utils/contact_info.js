// Single place to change the details shown on the Contact page and used by the contact form.
export const SUPPORT_EMAIL = "ilungagustave73@gmail.com";
export const SUPPORT_PHONE = "+260 774 842846";

export const contactInfo = [
  {
    id: 1,
    icon: "mail",
    title: "Email",
    label: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 2,
    icon: "call",
    title: "Phone",
    label: SUPPORT_PHONE,
    href: `tel:${SUPPORT_PHONE.replace(/\s/g, "")}`,
    note: "Monday to Friday, 9am to 6pm CAT",
  },
  {
    id: 3,
    icon: "location_on",
    title: "Location",
    label: "Lusaka, Zambia",
  },
];
