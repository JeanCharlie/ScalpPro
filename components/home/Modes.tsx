import Image from "next/image";
import Container from "@/components/ui/Container";

interface Mode {
  id:                string;
  name:              string;
  boldText:          string;
  description:       string;
  imageSrc:          string;
  imageAlt:          string;
  indicatorGradient: string;
  lightLabel:        string;
  delayClass:        string;
}

const modes: Mode[] = [
  {
    id:                "wake",
    name:              "Wake Mode",
    boldText:          "Peinado rápido",
    description:       " para activar el cuero cabelludo por la mañana. Ideal para despertar y preparar el cabello para el día.",
    imageSrc:          "/images/home/mode-wake.jpg",
    imageAlt:          "Modo Wake — mañana",
    indicatorGradient: "linear-gradient(135deg, #c0392b, #a93226)",
    lightLabel:        "LUZ ROJA",
    delayClass:        "mode-card-delay-1",
  },
  {
    id:                "relax",
    name:              "Relax Mode",
    boldText:          "Amasado suave",
    description:       " que mejora la microcirculación. Perfecto para una pausa relajante a media tarde.",
    imageSrc:          "/images/home/mode-relax.png",
    imageAlt:          "Modo Relax — tarde",
    indicatorGradient: "linear-gradient(135deg, #1e8449, #196f3d)",
    lightLabel:        "LUZ VERDE",
    delayClass:        "mode-card-delay-2",
  },
  {
    id:                "sleep",
    name:              "Sleep Mode",
    boldText:          "Velocidades alternas",
    description:       " para aliviar la tensión y favorecer un descanso más profundo. Tu ritual nocturno.",
    imageSrc:          "/images/home/mode-sleep.png",
    imageAlt:          "Modo Sleep — noche",
    indicatorGradient: "linear-gradient(135deg, #2980b9, #1f618d)",
    lightLabel:        "LUZ AZUL",
    delayClass:        "mode-card-delay-3",
  },
];

interface IntensityLevel {
  dotColor: string;
  label:    string;
  strength: string;
}

const intensityLevels: IntensityLevel[] = [
  { dotColor: "#8B7B8A", label: "Nivel 1", strength: "Suave" },
  { dotColor: "#7D4A6A", label: "Nivel 2", strength: "Medio" },
  { dotColor: "#5C4A6D", label: "Nivel 3", strength: "Fuerte" },
];

interface ModeCardProps {
  mode: Mode;
}

function ModeCard({ mode }: ModeCardProps) {
  return (
    <article
      className={`how-mode-card mode-card ${mode.delayClass} bg-ivory rounded-[20px] border-l-[5px] border-brand text-center transition-all duration-300 hover:-translate-y-1.5 overflow-hidden`}
      style={{ boxShadow: "0 4px 20px rgba(92, 74, 109, 0.06)" }}
    >
      <div className="relative aspect-square w-full">
        <Image
          src={mode.imageSrc}
          alt={mode.imageAlt}
          fill
          sizes="(max-width: 768px) 85vw, 33vw"
          className="object-cover rounded-2xl"
        />
      </div>

      <div className="p-8 pt-6">
        <div
          className="w-14 h-14 rounded-full mx-auto mb-5"
          style={{
            background:  mode.indicatorGradient,
            boxShadow:   "0 8px 24px rgba(92, 74, 109, 0.15)",
          }}
          aria-hidden="true"
        />
        <span className="block font-body text-[0.875rem] font-semibold tracking-[0.08em] text-brand mb-2">
          {mode.lightLabel}
        </span>
        <h3 className="font-display text-2xl font-semibold text-ink mb-2">
          {mode.name}
        </h3>
        <p className="font-body text-[0.9375rem] leading-[1.7] text-ink">
          <strong>{mode.boldText}</strong>
          {mode.description}
        </p>
      </div>
    </article>
  );
}

export default function Modes() {
  return (
    <section className="bg-cream-dark py-20">
      <Container>

        <header className="text-center mb-12 animate-fade-in-up">
          <h2 className="font-display font-semibold tracking-tight text-ink text-[clamp(3rem,6vw,4.25rem)] mb-4">
            3 modos para{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              cada momento
            </span>
          </h2>
          <p className="font-body text-base text-ink max-w-[560px] mx-auto leading-[1.7]">
            Adapta tu masaje al momento del día. Luz roja, verde o azul según lo que necesites.
          </p>
        </header>

        <div className="how-cards-grid">
          {modes.map((mode) => (
            <ModeCard key={mode.id} mode={mode} />
          ))}
        </div>

        {/* Intensidad ajustable */}
        <div
          className="mt-12 px-9 py-8 bg-ivory rounded-[20px] border-l-[5px] border-brand animate-fade-in-up [animation-delay:0.4s] [animation-fill-mode:backwards]"
          style={{ boxShadow: "0 4px 24px rgba(92, 74, 109, 0.08)" }}
        >
          <h3 className="font-display text-2xl font-semibold text-ink mb-3">
            Intensidad{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              ajustable
            </span>
          </h3>
          <p className="font-body text-[0.9375rem] leading-[1.7] text-ink">
            Elige entre tres niveles de intensidad EMS para personalizar tu experiencia de masaje.
          </p>
          <div className="flex flex-wrap gap-6 mt-5">
            {intensityLevels.map((level) => (
              <span
                key={level.label}
                className="flex items-center gap-2 font-body text-[0.9375rem] text-ink"
              >
                <span
                  className="shrink-0 w-3.5 h-3.5 rounded-full"
                  style={{ background: level.dotColor }}
                  aria-hidden="true"
                />
                {level.label} —{" "}
                <strong>{level.strength}</strong>
              </span>
            ))}
          </div>
        </div>

      </Container>
    </section>
  );
}
