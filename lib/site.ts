export const nav = [
  ["Trades", "#trades"], ["What You Get", "#deliverables"], ["Pricing", "#pricing"],
  ["How It Works", "#how-it-works"], ["FAQ", "#faq"],
] as const;

const phone = (process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "").trim();
const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const email = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();
const abn = (process.env.NEXT_PUBLIC_BUSINESS_ABN ?? "").replace(/\D/g, "");
export const site = {
  name: "Quick Takeoff",
  origin: "https://quicktakeoff.com.au",
  phone: /^\+?[\d ()-]{8,22}$/.test(phone) ? phone : "",
  whatsapp: /^[1-9]\d{7,14}$/.test(whatsapp) ? "https://wa.me/" + whatsapp : "",
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "",
  abn: /^\d{11}$/.test(abn) ? abn : "",
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
};
