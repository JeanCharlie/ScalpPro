import Image from "next/image";
import Container from "@/components/ui/Container";

interface TextSegment {
  text: string;
  bold?: boolean;
}

interface Benefit {
  number: string;
  segments: TextSegment[];
}

const benefits: Benefit[] = [
  {
    number: "01",
    segments: [
      { text: "72 dientes redondeados", bold: true },
      { text: " y terapia de luz roja trabajan juntos para masajear el cuero cabelludo con " },
      { text: "estimulación más profunda", bold: true },
      { text: "." },
    ],
  },
  {
    number: "02",
    segments: [
      { text: "Modo Wake", bold: true },
      { text: " (luz roja) para peinado rápido; " },
      { text: "Modo Relax", bold: true },
      { text: " (luz verde) mejora la microcirculación; " },
      { text: "Modo Sleep", bold: true },
      { text: " (luz azul) alivia la tensión y promueve el descanso profundo." },
    ],
  },
  {
    number: "03",
    segments: [
      { text: "Depósito extraíble de " },
      { text: "6 ml", bold: true },
      { text: " y " },
      { text: "6 perlas elásticas", bold: true },
      { text: " que distribuyen aceites nutritivos de forma uniforme. " },
      { text: "Sin manchas.", bold: true },
    ],
  },
];

function renderSegments(segments: TextSegment[]) {
  return segments.map((seg, i) =>
    seg.bold ? <strong key={i}>{seg.text}</strong> : <span key={i}>{seg.text}</span>
  );
}

interface BenefitBadgeProps {
  benefit: Benefit;
  delayClass: string;
  gridClass: string;
}

function BenefitBadge({ benefit, delayClass, gridClass }: BenefitBadgeProps) {
  return (
    <article
      className={`benefit-badge ${delayClass} ${gridClass} relative z-10 bg-ivory rounded-2xl px-7 py-6 border-l-[5px] border-brand transition-all duration-300 hover:-translate-y-1`}
      style={{ boxShadow: "0 6px 24px rgba(92, 74, 109, 0.12)" }}
    >
      <span className="block font-body text-[0.9375rem] font-bold tracking-[0.12em] text-brand mb-2">
        {benefit.number}
      </span>
      <p className="font-body text-[1.125rem] leading-[1.7] text-ink tracking-[0.01em]">
        {renderSegments(benefit.segments)}
      </p>
    </article>
  );
}

export default function Benefits() {
  return (
    <section className="bg-cream py-20">
      <Container>

        <header className="text-center mb-12 animate-fade-in-up">
          <h2 className="font-display font-semibold tracking-tight text-ink text-[clamp(3rem,6vw,4.25rem)] mb-4">
            Tres formas de{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              transformar tu cabello
            </span>
          </h2>
          <p className="font-body text-base text-ink max-w-[560px] mx-auto leading-[1.7]">
            Tres tecnologías integradas trabajan juntas para una experiencia{" "}
            <span className="text-brand font-semibold">cómoda y efectiva</span>{" "}
            desde el primer uso.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(320px,1.2fr)_1fr] gap-6 lg:gap-8 lg:min-h-[520px] lg:items-center">

          {/* Imagen central */}
          <div
            className="relative rounded-3xl overflow-hidden aspect-[4/5] max-h-[420px] lg:max-h-[560px] lg:col-start-2 lg:row-start-1 lg:row-span-3"
            style={{ boxShadow: "0 16px 48px rgba(92, 74, 109, 0.15)" }}
          >
            <Image
              src="/images/home/benefits.png"
              alt="Mujer usando el masajeador eléctrico de cuero cabelludo"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
          </div>

          {/* Badge 1 — izquierda arriba */}
          <BenefitBadge
            benefit={benefits[0]}
            delayClass="benefit-badge-delay-1"
            gridClass="lg:col-start-1 lg:row-start-1 lg:self-end"
          />

          {/* Badge 2 — derecha arriba */}
          <BenefitBadge
            benefit={benefits[1]}
            delayClass="benefit-badge-delay-2"
            gridClass="lg:col-start-3 lg:row-start-1 lg:self-end"
          />

          {/* Badge 3 — abajo centrado */}
          <BenefitBadge
            benefit={benefits[2]}
            delayClass="benefit-badge-delay-3"
            gridClass="lg:col-start-1 lg:col-span-3 lg:row-start-3 lg:justify-self-center lg:max-w-[400px]"
          />

        </div>
      </Container>
    </section>
  );
}
