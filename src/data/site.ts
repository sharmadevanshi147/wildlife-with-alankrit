import { asset } from "@/lib/asset";

/**
 * Name, contact details and links.
 * Leave a value as "" until you have it. The site then shows a clear placeholder.
 */
export const site = {
  name: "Alankrit Sharma",
  /** Used in search results. */
  intro: "Private and group wildlife safaris across India.",
  /** Full web address, e.g. "https://example.com". Also needed for search engines. */
  url: "",
  /** Set to true on launch day. Until then search engines are told to stay away. */
  live: false,

  /** With country code, digits only, e.g. "919800000000". */
  whatsapp: "918010586898",
  /** As people should read it, e.g. "+91 98000 00000". */
  phone: "+91 80105 86898",
  email: "enquiries@wildlifewithalankrit.com",
  /** Handle without the @. */
  instagram: "wildlifebyalankrit",

  /** Files in /public, made from /brand by scripts/logo.mjs. */
  logo: asset("/brand/logo.webp"),
  logoNav: asset("/brand/logo-nav.webp"),
  signature: asset("/brand/signature.webp"),
};

/** Shown in the footer of every page. */
export const photoNotice = "Every photograph here was taken by Alankrit Sharma and is protected by copyright. Using one without his written permission will lead to legal action.";

export const designer = { name: "Designshi (Devanshi\u00a0Sharma)", url: "https://sharmadevanshi147.github.io/designshi/" };

export const PLACEHOLDER = {
  name: "Brand Name",
  phone: "Phone number to be added",
  email: "Email to be added",
  instagram: "Instagram to be added",
  signature: "Signature to be added",
  price: "Price to be added",
};

export const siteName = site.name || PLACEHOLDER.name;
export const siteUrl = site.url || process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
export const instagramUrl = site.instagram ? `https://www.instagram.com/${site.instagram}/` : "";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/prints/", label: "Prints" },
  { href: "/calendar-2027/", label: "Calendar 2027" },
  { href: "/contact/", label: "Contact" },
];

export const policies = [
  { href: "/terms/", label: "Terms" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/safety-and-consent/", label: "Safety and consent" },
  { href: "/shipping-and-refunds/", label: "Shipping and refunds" },
];
