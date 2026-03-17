"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";

interface FaqItem {
  id:       string;
  question: string;
  answer:   string;
}

const faqs: FaqItem[] = [
  {
    id:       "charging",
    question: "¿Puedo usar el masajeador mientras se carga?",
    answer:   "No. Este producto no puede encenderse mientras se carga. Cárgalo completamente antes de usarlo. La luz roja parpadea durante la carga y se queda fija cuando está completamente cargado.",
  },
  {
    id:       "battery",
    question: "¿Cuánto dura la batería?",
    answer:   "Aproximadamente 3,5 horas de uso por carga completa. La carga tarda entre 2,5 y 3 horas con el cable Type-C incluido.",
  },
  {
    id:       "oils",
    question: "¿Qué aceites o líquidos puedo usar en el depósito?",
    answer:   "Puedes usar cualquier aceite para el crecimiento del cabello o líquido nutritivo para el cuero cabelludo que fluya con facilidad. El depósito extraíble de 6 ml es compatible con la mayoría de productos capilares líquidos. Evita fórmulas espesas o pegajosas.",
  },
  {
    id:       "modes",
    question: "¿Cuál es la diferencia entre los tres modos?",
    answer:   "Wake (rojo): peinado rápido con estimulación de puntos de acupuntura. Relax (verde): amasado suave para mejorar la microcirculación. Sleep (azul): velocidades alternas para aliviar la tensión y favorecer el descanso.",
  },
  {
    id:       "returns",
    question: "¿Cuál es la política de devoluciones?",
    answer:   "Aceptamos devoluciones únicamente por productos defectuosos o incorrectos dentro de los 14 días posteriores a la recepción. Para iniciar un reembolso o sustitución, envíanos una foto o vídeo del producto a contacto@scalpro.com. Una vez verificado, procesaremos el reembolso al método de pago original o enviaremos un reemplazo. Los gastos de envío no son reembolsables.",
  },
];

function ChevronIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={`w-5 h-5 shrink-0 text-brand transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) =>
    setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="bg-cream-dark py-20">
      <Container size="narrow">

        <header className="text-center mb-12">
          <h2 className="font-display font-semibold text-ink text-[clamp(2.25rem,4vw,3.25rem)] mb-3">
            Preguntas frecuentes
          </h2>
          <p className="font-body text-[0.9375rem] text-ink/85">
            Todo lo que necesitas saber antes de comprar
          </p>
        </header>

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <article
                key={faq.id}
                className={`bg-ivory rounded-2xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "border-brand/30 shadow-[0_8px_32px_rgba(92,74,109,0.12)]"
                    : "border-[rgba(212,207,204,0.6)] hover:shadow-[0_4px_20px_rgba(92,74,109,0.1)]"
                }`}
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-display text-[1.1rem] font-semibold text-ink leading-snug transition-colors duration-200 hover:bg-brand/[0.06] cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${faq.id}`}
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => toggle(faq.id)}
                >
                  {faq.question}
                  <ChevronIcon isOpen={isOpen} />
                </button>

                <div
                  id={`faq-content-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${faq.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`font-body text-base leading-relaxed text-ink/90 px-6 pb-5 border-l-4 transition-all duration-300 ${
                        isOpen ? "border-brand ml-6 pl-4" : "border-transparent"
                      }`}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </Container>
    </section>
  );
}
