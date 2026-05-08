import { MessageCircleMore } from "lucide-react";
import { whatsappHref } from "@/lib/site-data";

type WhatsAppButtonProps = {
  label?: string;
  className?: string;
};

export function WhatsAppButton({
  label = "Solicitar orçamento",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-action)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[color:var(--color-action-shadow)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-action-hover)] ${className}`}
    >
      <MessageCircleMore size={18} />
      {label}
    </a>
  );
}
