import { Camera, MapPin, Phone } from "lucide-react";
import { instagramUrl, units, whatsappHref } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[#0f2f26] py-14 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 md:grid-cols-3 md:px-8">
        <div>
          <h3 className="text-2xl font-bold">Rei das Rações</h3>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/75">
            Loja especializada em rações e produtos pet, com atendimento ágil e
            profissional para cães e gatos.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10"
              aria-label="Instagram"
            >
              <Camera size={18} />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/30 px-4 text-sm font-semibold transition hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold">Unidades</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {units.map((unit) => (
              <li key={unit.name} className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>{unit.address}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold">Contato</h4>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/80">
            <Phone size={16} />
            (11) 96435-7625
          </p>
          <p className="mt-6 text-xs text-white/60">
            © {new Date().getFullYear()} Rei das Rações. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
