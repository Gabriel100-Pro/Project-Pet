"use client";

import { motion } from "framer-motion";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function FinalCtaSection() {
  return (
    <section id="contato" className="py-20">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(120deg,#123a2e_0%,#1f5f4b_45%,#26795f_100%)] px-6 py-12 text-center text-white md:px-12 md:py-16"
        >
          <div className="absolute -left-12 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute -right-8 top-6 h-24 w-24 rounded-full bg-[#f1c66a]/40 blur-2xl" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Fale conosco agora
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            Garanta hoje a melhor nutrição para o seu pet com um orçamento
            imediato no WhatsApp.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 md:text-lg">
            Equipe pronta para te atender, recomendar a melhor ração e agilizar
            seu pedido em poucos minutos.
          </p>
          <div className="mt-8">
            <WhatsAppButton
              label="Quero meu orçamento agora"
              className="bg-[#f1c66a] text-[#103327] hover:bg-[#ffd981]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
