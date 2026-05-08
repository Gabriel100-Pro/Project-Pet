"use client";

import { CheckCircle2 } from "lucide-react";
import { benefits } from "@/lib/site-data";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";

export function BenefitsSection() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionTitle
            overline="Benefícios"
            title="Por que clientes escolhem nossa loja"
            description="Cada detalhe foi pensado para oferecer praticidade, confiança e suporte rápido para tutores de pets."
            centered
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit} delay={index * 0.07}>
              <div className="h-full rounded-2xl border border-[var(--color-border)] bg-white p-5 text-center shadow-[0_18px_40px_-38px_rgba(0,0,0,0.7)]">
                <CheckCircle2 className="mx-auto mb-3 text-[var(--color-brand)]" size={22} />
                <p className="text-sm font-semibold leading-relaxed text-[var(--color-ink)]">
                  {benefit}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
