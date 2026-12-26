import { site } from "@/data/site";

/** Without a number yet, WhatsApp opens and asks who to send the message to. */
export const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const helloMessage = "Hello, I would like to know more about your safaris.";
