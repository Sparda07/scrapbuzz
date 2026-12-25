// How to reach Scrap-Buzz, in one place: the footer, the contact page and the legal pages all read from here.
// To switch on a social link, put its address in `href`; until then it shows as "Link coming soon" and is not a link.
export const EMAIL = "info@scrap-buzz.com";

export type Channel = { id: "mail" | "whatsapp" | "instagram" | "facebook"; label: string; href: string | null; note: string };

export const CHANNELS: Channel[] = [
  { id: "mail", label: "Email", href: `mailto:${EMAIL}`, note: EMAIL },
  { id: "whatsapp", label: "WhatsApp", href: null, note: "Link coming soon" },
  { id: "instagram", label: "Instagram", href: null, note: "Link coming soon" },
  { id: "facebook", label: "Facebook", href: null, note: "Link coming soon" },
];
