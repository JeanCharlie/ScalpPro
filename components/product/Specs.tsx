"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";

interface SpecItem {
  label:    string;
  value:    string;
  isAccent?: boolean;
}

interface SpecTab {
  id:    string;
  label: string;
  specs: SpecItem[];
}

const tabs: SpecTab[] = [
  {
    id:    "design",
    label: "Diseño y materiales",
    specs: [
      { label: "Material",          value: "ABS + POM + Silicona" },
      { label: "Color",             value: "Rojo",     isAccent: true },
      { label: "Modelo",            value: "H-GO1" },
      { label: "Dimensiones",       value: "21.2 × 8.5 × 5 cm" },
      { label: "Depósito de aceite",value: "6 ml",     isAccent: true },
    ],
  },
  {
    id:    "power",
    label: "Potencia y carga",
    specs: [
      { label: "Potencia",          value: "5W" },
      { label: "Voltaje de entrada",value: "5V 1A" },
      { label: "Batería",           value: "3.7V 1500 mAh" },
      { label: "Tiempo de carga",   value: "2,5–3 h",  isAccent: true },
      { label: "Autonomía",         value: "~3,5 h",   isAccent: true },
    ],
  },
];

const packingItems: string[] = [
  "1× Cepillo masajeador rojo",
  "1× Cable de carga Type-C",
  "1× Manual de instrucciones",
  "1× Bolsa de almacenamiento",
  "1× Caja de presentación",
];

export default function Specs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const currentTab = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <section className="bg-cream py-20">
      <Container size="medium">

        <header className="text-center mb-12 animate-fade-in-up">
          <h2 className="font-display font-semibold tracking-tight text-ink text-[clamp(3rem,6vw,4.25rem)] mb-3">
            Especificaciones{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              técnicas
            </span>
          </h2>
          <p className="font-body text-base text-ink leading-[1.7]">
            Todo lo que necesitas saber sobre tu{" "}
            <span className="text-brand font-semibold">masajeador</span>
          </p>
        </header>

        {/* Tabs */}
        <div
          className="flex gap-2 mb-6 border-b-2 border-brand/15 flex-wrap"
          role="tablist"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-body text-base font-semibold tracking-wide -mb-0.5 border-b-[3px] transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-brand border-brand"
                    : "text-ink/50 border-transparent hover:text-brand"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Panel activo */}
        <div
          id={`panel-${currentTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentTab.id}`}
          className="animate-fade-in-up grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {currentTab.specs.map((spec, i) => (
            <dl
              key={spec.label}
              className="flex justify-between items-center gap-4 bg-ivory rounded-xl px-6 py-5 border-l-[5px] border-brand transition-all duration-300 hover:-translate-y-0.5"
              style={{
                boxShadow: "0 4px 16px rgba(92, 74, 109, 0.08)",
                animationDelay: `${i * 0.03 + 0.05}s`,
              }}
            >
              <dt className="font-body text-[0.9375rem] text-ink font-normal">{spec.label}</dt>
              <dd
                className={`font-display text-[0.9375rem] font-semibold text-right ${
                  spec.isAccent ? "text-brand" : "text-ink"
                }`}
              >
                {spec.value}
              </dd>
            </dl>
          ))}
        </div>

        {/* Nota importante */}
        <div
          className="mt-8 px-7 py-6 bg-brand/[0.08] rounded-xl border-l-[5px] border-brand font-body text-[0.9375rem] text-ink leading-[1.7]"
          style={{ boxShadow: "0 4px 20px rgba(92, 74, 109, 0.1)" }}
        >
          <strong className="text-brand">Importante:</strong> El producto no puede encenderse mientras se carga. La luz roja parpadea durante la carga y se queda fija cuando está completamente cargado.
        </div>

        {/* Contenido de la caja */}
        <div className="mt-10 animate-fade-in-up [animation-delay:0.3s] [animation-fill-mode:backwards]">
          <h3 className="font-display text-2xl font-semibold text-ink mb-5">
            Contenido de la{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              caja
            </span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3">
            {packingItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-body text-[0.9375rem] text-ink py-1.5"
              >
                <span className="text-brand font-bold text-xl leading-none mt-0.5" aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

      </Container>
    </section>
  );
}
