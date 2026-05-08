export const WHATSAPP_NUMBER = "5511964357625";
export const WHATSAPP_MESSAGE =
  "Olá, vim pelo site e quero saber o orçamento das rações.";

export const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const instagramUrl =
  "https://www.instagram.com/rei.dasgaiolas?igsh=MWhxOXR5NTc0d2JjdQ==";

export const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Produtos", href: "#produtos" },
  { label: "Unidades", href: "#unidades" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

export const products = [
  {
    name: "Pedigree Cães Adultos",
    category: "Cachorro",
    description: "Nutrição completa para vitalidade, energia e pelagem saudável.",
    image: "/images/products/pedigree-cachorro.png",
  },
  {
    name: "Magnus Premium",
    category: "Cachorro",
    description: "Excelente custo-benefício para alimentação diária de qualidade.",
    image: "/images/products/magnus-cachorro.png",
  },
  {
    name: "Special Dog",
    category: "Cachorro",
    description: "Linha premium para cães com foco em digestão e bem-estar.",
    image: "/images/products/special-dog-cachorro.png",
  },
  {
    name: "Golden Cães",
    category: "Cachorro",
    description: "Sabor e equilíbrio nutricional para todas as fases da vida.",
    image: "/images/products/golden-cachorro.png",
  },
  {
    name: "Gran Plus",
    category: "Cachorro",
    description: "Formulações especiais com alto padrão de qualidade.",
    image: "/images/products/granplus-cachorro.png",
  },
  {
    name: "Special Cat",
    category: "Gato",
    description: "Nutrição ideal para gatos exigentes, com alta palatabilidade.",
    image: "/images/products/specialcat-gato.png",
  },
  {
    name: "Golden Gatos",
    category: "Gato",
    description: "Ração com nutrientes essenciais para saúde e longevidade felina.",
    image: "/images/products/golden-gato.png",
  },
  {
    name: "Milho para Criação",
    category: "Complemento",
    description: "Opção de suporte para criação e alimentação complementar.",
    image: "/images/products/milho-criacao.png",
  },
];

export const units = [
  {
    name: "Unidade Jardim Leônidas Moreira",
    address: "Rua Crestins, 335 - Jd. Leônidas Moreiras",
    phone: "(11) 96435-7625",
    maps: "https://www.google.com/maps/search/?api=1&query=Rua+Crestins%2C+335+-+Jd.+Le%C3%B4nidas+Moreiras",
  },
  {
    name: "Unidade Jardim Helga",
    address: "Rua Luiz Gonzaga Freire, 536 - Jd. Helga",
    phone: "(11) 96435-7625",
    maps: "https://www.google.com/maps/search/?api=1&query=Rua+Luiz+Gonzaga+Freire%2C+536+-+Jd.+Helga",
  },
  {
    name: "Unidade Jardim Celeste",
    address: "Rua Natal Pigassi, 881 - Jd. Celeste",
    phone: "(11) 96435-7625",
    maps: "https://www.google.com/maps/search/?api=1&query=Rua+Natal+Pigassi%2C+881+-+Jd.+Celeste",
  },
  {
    name: "Unidade Domingos Bicudo",
    address: "Rua Domingos Bicudo, 581",
    phone: "(11) 96435-7625",
    maps: "https://www.google.com/maps/search/?api=1&query=Rua+Domingos+Bicudo%2C+581",
  },
];

export const benefits = [
  "Atendimento rápido no WhatsApp",
  "Rações de alta qualidade e marcas confiáveis",
  "Grande variedade para cães e gatos",
  "Entrega rápida e eficiente",
  "Atendimento personalizado para o seu pet",
];

export const galleryImages = [
  "/images/products/pedigree-cachorro.png",
  "/images/products/magnus-cachorro.png",
  "/images/products/special-dog-cachorro.png",
  "/images/products/golden-cachorro.png",
  "/images/products/granplus-cachorro.png",
  "/images/products/specialcat-gato.png",
  "/images/products/golden-gato.png",
  "/images/products/milho-criacao.png",
];
