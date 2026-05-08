"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { products } from "@/lib/site-data";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function ProductsSection() {
  return (
    <section id="produtos" className="py-20">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionTitle
            overline="Produtos"
            title="Rações e itens pet com seleção premium"
            description="Trabalhamos com marcas reconhecidas e produtos de alta aceitação para cães e gatos."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white shadow-[0_14px_40px_-30px_rgba(0,0,0,0.55)]"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                  sizes="(max-width: 1280px) 50vw, 25vw"
                />
              </div>
              <div className="space-y-4 p-5">
                <span className="inline-flex rounded-full bg-[var(--color-brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-brand)]">
                  {product.category}
                </span>
                <h3 className="text-lg font-bold text-[var(--color-ink)]">{product.name}</h3>
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {product.description}
                </p>
                <WhatsAppButton label="Solicitar orçamento" className="w-full py-2.5" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
