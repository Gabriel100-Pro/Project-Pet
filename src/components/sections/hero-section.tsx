"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Store, Timer } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 md:pt-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_20%,#fff2cf_0%,transparent_35%),radial-gradient(circle_at_90%_10%,#d6f6ef_0%,transparent_35%),linear-gradient(180deg,#fffefb_0%,#f7faf8_80%)]" />
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-20 md:grid-cols-2 md:items-center md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand)]">
            Nutrição premium para pets
          </span>
          <h1 className="text-4xl font-extrabold leading-tight text-[var(--color-ink)] md:text-6xl">
            A ração ideal para o seu pet com atendimento rápido e profissional.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[var(--color-muted)]">
            Trabalhamos com as melhores marcas para cães e gatos, orientação
            personalizada e resposta imediata no WhatsApp para orçamento.
          </p>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton label="Solicitar orçamento agora" />
            <a
              href="#produtos"
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
            >
              Ver produtos
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, text: "Marcas confiáveis" },
              { icon: Timer, text: "Atendimento rápido" },
              { icon: Store, text: "Múltiplas unidades" },
            ].map((item) => (
              <div
                key={item.text}
                className="rounded-2xl border border-[var(--color-border)] bg-white/90 p-3"
              >
                <item.icon size={18} className="mb-1 text-[var(--color-brand)]" />
                <p className="text-sm font-semibold text-[var(--color-ink)]">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -left-6 -top-6 h-28 w-28 rounded-full bg-[var(--color-brand-soft)] blur-2xl" />
          <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-[var(--color-action)]/20 blur-2xl" />
          <div className="relative rounded-[2rem] border border-white/70 bg-white p-4 shadow-[0_20px_80px_-30px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/products/granplus-cachorro.png"
              alt="Ração premium para cães"
              width={900}
              height={900}
              className="h-auto w-full rounded-[1.5rem] object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
