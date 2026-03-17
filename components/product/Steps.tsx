import Image from "next/image";
import Container from "@/components/ui/Container";

interface Step {
  number:      string;
  title:       string;
  description: string;
  imageSrc:    string;
  imageAlt:    string;
  delayClass:  string;
}

const steps: Step[] = [
  {
    number:      "1",
    title:       "Añade aceite",
    description: "Retira el tapón y rellena el depósito de 6 ml con tu aceite favorito (opcional).",
    imageSrc:    "/images/home/oil.png",
    imageAlt:    "Añadir aceite al depósito",
    delayClass:  "mode-card-delay-1",
  },
  {
    number:      "2",
    title:       "Enciéndelo",
    description: "Mantén pulsado el botón 2 segundos para encender. Luz roja por defecto.",
    imageSrc:    "/images/home/step-2.jpg",
    imageAlt:    "Mantener pulsado el botón para encender",
    delayClass:  "mode-card-delay-2",
  },
  {
    number:      "3",
    title:       "Cambia el modo",
    description: "Pulsa brevemente para cambiar: rojo (Wake), verde (Relax), azul (Sleep).",
    imageSrc:    "/images/home/step-3.jpg",
    imageAlt:    "Cambiar el modo de luz",
    delayClass:  "mode-card-delay-3",
  },
  {
    number:      "4",
    title:       "Disfruta",
    description: "Masajea suavemente el cuero cabelludo con movimientos circulares.",
    imageSrc:    "/images/home/benefits.png",
    imageAlt:    "Usar el masajeador con movimientos circulares",
    delayClass:  "mode-card-delay-4",
  },
];

interface StepCardProps {
  step: Step;
}

function StepCard({ step }: StepCardProps) {
  return (
    <article
      className={`step-card mode-card ${step.delayClass} relative z-[1] bg-ivory rounded-[20px] overflow-hidden border-l-[5px] border-brand transition-all duration-300 hover:-translate-y-1`}
      style={{ boxShadow: "0 8px 32px rgba(92, 74, 109, 0.12)" }}
    >
      {/* Número */}
      <div className="px-6 pt-4">
        <span
          className="inline-flex items-center justify-center w-11 h-11 rounded-full font-display text-xl font-bold text-ivory bg-brand leading-none shrink-0"
          style={{ boxShadow: "0 4px 12px rgba(92, 74, 109, 0.25)" }}
          aria-label={`Paso ${step.number}`}
        >
          {step.number}
        </span>
      </div>

      {/* Imagen */}
      <div className="relative aspect-square w-full mt-3">
        <Image
          src={step.imageSrc}
          alt={step.imageAlt}
          fill
          sizes="(max-width: 768px) 85vw, (max-width: 900px) 50vw, 25vw"
          className="object-cover"
        />
      </div>

      {/* Contenido */}
      <div className="px-6 py-5">
        <h3 className="font-display text-xl font-semibold text-ink mb-2">
          {step.title}
        </h3>
        <p className="font-body text-[0.9375rem] leading-relaxed text-ink/90">
          {step.description}
        </p>
      </div>
    </article>
  );
}

export default function Steps() {
  return (
    <section className="bg-cream py-20">
      <Container>

        <header className="text-center mb-12 animate-fade-in-up">
          <h2 className="font-display font-semibold tracking-tight text-ink text-[clamp(3rem,6vw,4.25rem)] mb-4">
            Úsalo en{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              4 pasos
            </span>
          </h2>
          <p className="font-body text-base text-ink max-w-[560px] mx-auto leading-[1.7]">
            Simple e intuitivo. Empieza a disfrutar tu masaje desde el primer día.
          </p>
        </header>

        <div className="steps-grid">
          {steps.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </div>

      </Container>
    </section>
  );
}
