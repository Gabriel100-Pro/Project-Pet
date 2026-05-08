"use client";

import { Menu, PawPrint, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/site-data";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#inicio" className="flex items-center gap-2 text-[var(--color-ink)]">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
            <PawPrint size={20} />
          </span>
          <span>
            <strong className="block text-base leading-none">Rei das Rações</strong>
            <small className="text-xs text-[var(--color-muted)]">Premium Pet Store</small>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[var(--color-ink)]/80 transition hover:text-[var(--color-brand)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton label="Chamar no WhatsApp" className="px-5 py-2.5 text-xs" />
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-ink)] lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Abrir menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[var(--color-border)] bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold text-[var(--color-ink)]"
              >
                {item.label}
              </a>
            ))}
            <WhatsAppButton />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
