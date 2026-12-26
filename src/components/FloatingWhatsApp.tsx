import { helloMessage, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function FloatingWhatsApp() {
  return (
    <a href={whatsappLink(helloMessage)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f7a4a] text-white shadow-[0_10px_30px_-8px_#000] ring-1 ring-white/20 transition-colors duration-300 hover:bg-[#2a9159]">
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
