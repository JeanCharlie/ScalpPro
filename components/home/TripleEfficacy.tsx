import Image from "next/image";
import Container from "@/components/ui/Container";

interface EfficacyCard {
  number:      string;
  title:       string;
  description: string;
  imageSrc:    string;
  imageAlt:    string;
  delayClass:  string;
}

const cards: EfficacyCard[] = [
  {
    number:      "01",
    title:       "Mantenimiento del cuero cabelludo",
    description: "Luz infrarroja y masaje que mejoran la firmeza y la absorción de nutrientes. Un cuero cabelludo equilibrado.",
    imageSrc:    "/images/home/efficacy-1.jpg",
    imageAlt:    "Cuero cabelludo sano",
    delayClass:  "mode-card-delay-1",
  },
  {
    number:      "02",
    title:       "Cabello rico y denso",
    description: "La luz roja activa la circulación en los folículos. Raíces más fuertes y cabello más denso con el tiempo.",
    imageSrc:    "/images/home/efficacy-2.jpg",
    imageAlt:    "Cabello más denso y brillante",
    delayClass:  "mode-card-delay-2",
  },
  {
    number:      "03",
    title:       "Masaje de agarre",
    description: "72 dientes redondeados para un masaje intenso y real. Sensación profunda sin dañar el cuero cabelludo.",
    imageSrc:    "/images/home/benefits.png",
    imageAlt:    "Masaje intenso con los dientes del cepillo",
    delayClass:  "mode-card-delay-3",
  },
];

interface EfficacyCardProps {
  card: EfficacyCard;
}

function EfficacyCardItem({ card }: EfficacyCardProps) {
  return (
    <article
      className={`efficacy-card mode-card ${card.delayClass} bg-ivory rounded-[20px] overflow-hidden border-l-[5px] border-brand transition-all duration-300 hover:-translate-y-1.5`}
      style={{ boxShadow: "0 8px 32px rgba(92, 74, 109, 0.12)" }}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={card.imageSrc}
          alt={card.imageAlt}
          fill
          sizes="(max-width: 768px) 85vw, (max-width: 900px) 90vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="px-7 py-6">
        <span className="block font-body text-[0.9375rem] font-bold tracking-[0.12em] text-brand mb-2">
          {card.number}
        </span>
        <h3 className="font-display text-2xl font-semibold text-ink mb-3">
          {card.title}
        </h3>
        <p className="font-body text-[1.0625rem] leading-[1.65] text-ink/90">
          {card.description}
        </p>
      </div>
    </article>
  );
}

export default function TripleEfficacy() {
  return (
    <section className="bg-cream py-20">
      <Container>

        <header className="text-center mb-12 animate-fade-in-up">
          <h2 className="font-display font-semibold tracking-tight text-ink text-[clamp(3rem,6vw,4.25rem)] mb-4">
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              Triple eficacia
            </span>
          </h2>
          <p className="font-body text-base text-ink max-w-[560px] mx-auto leading-[1.7]">
            Tres beneficios que trabajan juntos para un cuero cabelludo más sano y un cabello más fuerte.
          </p>
        </header>

        <div className="efficacy-grid">
          {cards.map((card) => (
            <EfficacyCardItem key={card.number} card={card} />
          ))}
        </div>

      </Container>
    </section>
  );
}
