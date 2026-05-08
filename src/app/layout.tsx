import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rei das Rações | Rações Premium para Cães e Gatos",
  description:
    "Loja especializada em rações pet com atendimento rápido no WhatsApp, produtos premium e unidades físicas para melhor conveniência.",
  keywords: [
    "ração para cachorro",
    "ração para gato",
    "pet shop",
    "orçamento de ração",
    "rações premium",
    "whatsapp pet shop",
  ],
  openGraph: {
    title: "Rei das Rações",
    description:
      "Qualidade, variedade e atendimento rápido no WhatsApp para orçamento de rações.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
