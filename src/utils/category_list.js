// Names must match the `category` field on products and requests.
export const CATEGORY_LIST = [
    { name: "Electronics", icon: "devices", bgColor: "bg-blue-50", textColor: "text-primary-background" },
    { name: "Phones & Tablets", icon: "smartphone", bgColor: "bg-sky-50", textColor: "text-sky-700" },
    { name: "Fashion", icon: "checkroom", bgColor: "bg-purple-50", textColor: "text-purple-600" },
    { name: "Beauty", icon: "spa", bgColor: "bg-pink-50", textColor: "text-pink-600" },
    { name: "Home & Garden", icon: "yard", bgColor: "bg-green-50", textColor: "text-green-600" },
    { name: "Accessories", icon: "watch", bgColor: "bg-amber-50", textColor: "text-amber-700" },
    { name: "Food & Agriculture", icon: "nutrition", bgColor: "bg-lime-50", textColor: "text-lime-700" },
    { name: "Vehicles & Parts", icon: "directions_car", bgColor: "bg-slate-100", textColor: "text-slate-700" },
    { name: "Other", icon: "category", bgColor: "bg-orange-50", textColor: "text-orange-700" },
];

export const CATEGORY_NAMES = CATEGORY_LIST.map((category) => category.name);
