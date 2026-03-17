import { Product } from "@/types";

export const product: Product = {
  id:             "scalp-massager-pro",
  name:           "ScalpPro Massager",
  tagline:        "Masaje + luz terapéutica + aceite en un solo gesto.",
  description:    "El masajeador de cuero cabelludo definitivo. 72 dientes redondeados, terapia de luz roja y depósito de aceite integrado para estimular la circulación, reducir el estrés y promover el crecimiento del cabello.",
  price:          34.99,
  compareAtPrice: 69.99,
  currency:       "EUR",
  deliveryDays:   "5–7 días",
  images: [
    { src: "/images/home/hero.png",        alt: "ScalpPro Massager vista frontal" },
    { src: "/images/home/benefits.png",    alt: "ScalpPro Massager en uso" },
    { src: "/images/home/technology.jpg",  alt: "72 dientes redondeados" },
    { src: "/images/home/oil.png",         alt: "Depósito de aceite integrado" },
    { src: "/images/home/mode-wake.jpg",   alt: "Modo Wake — luz roja" },
  ],
  variants: [
    { id: "red",  label: "Rojo",  available: true  },
    { id: "pink", label: "Rosa",  available: true  },
    { id: "blue", label: "Azul",  available: false },
  ],
  features: [
    "72 dientes redondeados",
    "Luz terapéutica 630nm",
    "Depósito 6 ml",
    "Carga USB-C",
  ],
  rating:      4.7,
  reviewCount: 1243,
};
