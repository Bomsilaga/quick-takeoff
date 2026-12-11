export const nav = [
  ["Trades", "#trades"], ["What You Get", "#deliverables"], ["Pricing", "#pricing"],
  ["How It Works", "#how-it-works"], ["FAQ", "#faq"],
] as const;

const phone = (process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "").trim();
const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const email = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();
const DEFAULT_ABN = "47828511857";
function formatAbn(digits: string) {
  return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 11)}`;
}
const configuredAbn = (process.env.NEXT_PUBLIC_BUSINESS_ABN ?? "").replace(/\D/g, "");
const abnDigits = /^\d{11}$/.test(configuredAbn) ? configuredAbn : DEFAULT_ABN;
const abn = formatAbn(abnDigits);
export const site = {
  name: "Quick Takeoff",
  origin: "https://quicktakeoff.com.au",
  phone: /^\+?[\d ()-]{8,22}$/.test(phone) ? phone : "",
  whatsapp: /^[1-9]\d{7,14}$/.test(whatsapp) ? "https://wa.me/" + whatsapp : "",
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "",
  abn,
  abnLabel: `ABN ${abn}`,
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
};
