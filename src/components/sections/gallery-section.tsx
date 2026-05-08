"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import { galleryImages } from "@/lib/site-data";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";

export function GallerySection() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <section id="galeria" className="py-20">
      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionTitle
            overline="Galeria"
            title="Ambiente moderno e produtos de confiança"
            description="Veja nossa estrutura e alguns dos produtos mais procurados por tutores exigentes."
          />
        </Reveal>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-4">
          {galleryImages.map((image, index) => (
            <motion.button
              type="button"
              key={`${image}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              onClick={() => setActiveImage(image)}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={image}
                alt="Galeria da loja"
                width={800}
                height={1000}
                className="h-auto w-full object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-95"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4"
            onClick={() => setActiveImage(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Fechar imagem"
                onClick={() => setActiveImage(null)}
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white"
              >
                <X size={20} />
              </button>
              <Image
                src={activeImage}
                alt="Imagem ampliada da galeria"
                width={1200}
                height={1200}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
