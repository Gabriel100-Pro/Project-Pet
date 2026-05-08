"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";

export function AboutSection() {
  return (
    <section id="sobre" className="py-20">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-8">
        <Reveal>
          <SectionTitle
            overline="Sobre a loja"
            title="Confiança de quem entende de nutrição pet"
            description="Somos referência em rações e produtos pet, com foco em qualidade, atendimento humano e suporte rápido no WhatsApp. Nossa missão é facilitar sua compra com orientação certa para cada necessidade do seu pet."
          />
        </Reveal>
        <Reveal delay={0.15}>
          <div className="rounded-3xl border border-[var(--color-border)] bg-[linear-gradient(165deg,#fff_0%,#f9fffc_100%)] p-8 shadow-[0_20px_60px_-35px_rgba(19,61,46,0.55)]">
            <p className="text-5xl font-extrabold text-[var(--color-brand)]">4</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Unidades físicas
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
              Presença local para atender você com rapidez, proximidade e variedade
              de produtos para cães e gatos.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
