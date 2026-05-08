"use client";

import { MapPin, Navigation, Phone } from "lucide-react";
import { units } from "@/lib/site-data";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";

export function UnitsSection() {
  return (
    <section id="unidades" className="bg-[#f6fbf8] py-20">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionTitle
            overline="Unidades"
            title="Encontre a loja mais próxima"
            description="Temos unidades estrategicamente posicionadas para atender com rapidez e comodidade."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {units.map((unit, index) => {
            const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(unit.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

            return (
              <Reveal key={unit.name} delay={index * 0.08}>
                <article className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white">
                  <iframe
                    title={unit.name}
                    src={embedSrc}
                    loading="lazy"
                    className="h-44 w-full border-0"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="space-y-3 p-5">
                    <h3 className="text-lg font-bold text-[var(--color-ink)]">{unit.name}</h3>
                    <p className="flex items-start gap-2 text-sm text-[var(--color-muted)]">
                      <MapPin size={16} className="mt-0.5 text-[var(--color-brand)]" />
                      {unit.address}
                    </p>
                    <p className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
                      <Phone size={16} className="text-[var(--color-brand)]" />
                      {unit.phone}
                    </p>
                    <a
                      href={unit.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
                    >
                      <Navigation size={16} />
                      Como chegar
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
