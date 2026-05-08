import { MessageCircleMore } from "lucide-react";
import { whatsappHref } from "@/lib/site-data";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-green-400/40 transition hover:-translate-y-1"
    >
      <MessageCircleMore size={26} />
    </a>
  );
}
