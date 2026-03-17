import Image from "next/image";
import Container from "@/components/ui/Container";

interface Review {
  id:       string;
  imageSrc: string;
  stars:    number;
  text:     string;
}

const reviews: Review[] = [
  {
    id:       "r1",
    imageSrc: "/images/reviews/review01.avif",
    stars:    5,
    text:     "Este cepillo eléctrico ha hecho crecer pelo nuevo. Relaja el cuero cabelludo y promueve una buena circulación sanguínea en las raíces.",
  },
  {
    id:       "r2",
    imageSrc: "/images/reviews/review02.avif",
    stars:    5,
    text:     "Llegó descargado, pero después de cargarlo 2-3 horas lleva 3 días funcionando... Lo uso cada día y me encanta.",
  },
  {
    id:       "r3",
    imageSrc: "/images/reviews/review03.avif",
    stars:    5,
    text:     "¡Tiene una calidad increíble, el masaje es alucinante! 😍 Estoy encantada, gracias al vendedor.",
  },
  {
    id:       "r4",
    imageSrc: "/images/reviews/review04.avif",
    stars:    5,
    text:     "¡Genial! Un masajeador bastante potente en mi opinión.",
  },
  {
    id:       "r5",
    imageSrc: "/images/reviews/review05.avif",
    stars:    5,
    text:     "Todavía no lo he usado para aplicar sérum, pero lo usé para aliviar mi dolor de cabeza y parece que ayuda un poco.",
  },
  {
    id:       "r6",
    imageSrc: "/images/reviews/review06.avif",
    stars:    5,
    text:     "Un artículo muy práctico, ideal para masajes capilares. Su punto fuerte es que permite añadir aceite para el crecimiento del cabello y distribuirlo uniformemente. Lo recomiendo mucho.",
  },
  {
    id:       "r7",
    imageSrc: "/images/reviews/review07.avif",
    stars:    5,
    text:     "Me gustó mucho este masajeador 👍 Es muy práctico, la carga dura mucho tiempo. También facilitó el uso de un tónico especial para el crecimiento del cabello. ¡Muy buena idea! 👍",
  },
  {
    id:       "r8",
    imageSrc: "/images/reviews/review08.avif",
    stars:    5,
    text:     "Esta es mi segunda compra. Excelente cepillo masajeador.",
  },
];

function StarRating({ stars, size = "text-xl" }: { stars: number; size?: string }) {
  return (
    <span className={`${size} tracking-wide`} style={{ color: "#e6b800" }} aria-label={`${stars} de 5 estrellas`}>
      {"★".repeat(stars)}{"☆".repeat(5 - stars)}
    </span>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article
      className="flex-shrink-0 w-[340px] rounded-[20px] overflow-hidden border border-[rgba(212,207,204,0.6)] transition-all duration-300 hover:-translate-y-1.5"
      style={{ boxShadow: "0 12px 32px rgba(92, 74, 109, 0.12)" }}
    >
      <div className="relative aspect-square">
        <Image
          src={review.imageSrc}
          alt="Foto de reseña de cliente"
          fill
          sizes="340px"
          className="object-cover"
        />
        <div
          className="absolute bottom-0 left-0 right-0 px-5 py-6 flex flex-col gap-2"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.6) 60%, transparent 100%)" }}
        >
          <StarRating stars={review.stars} />
          <p className="font-body text-[1.0625rem] leading-relaxed text-white/98 line-clamp-4">
            {review.text}
          </p>
        </div>
      </div>
    </article>
  );
}

function ReviewTrack() {
  return (
    <>
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </>
  );
}

export default function Reviews() {
  return (
    <section className="bg-cream py-20 overflow-hidden">

      <Container>
      <header className="text-center mb-4 animate-fade-in-up">
        <h2 className="font-display font-semibold tracking-tight text-ink text-[clamp(3rem,6vw,4.25rem)] mb-3">
          Lo que dicen nuestros{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
          >
            clientes
          </span>
        </h2>
        <p className="font-body text-base text-ink leading-[1.7]">
          Reseñas reales de{" "}
          <span className="text-brand font-semibold">clientes reales</span>
        </p>
      </header>

      {/* Puntuación global */}
      <div
        className="flex items-center justify-center gap-6 flex-wrap mb-12 animate-fade-in-up [animation-delay:0.1s] [animation-fill-mode:backwards]"
      >

        <span
          className="font-display text-[3.5rem] font-semibold bg-clip-text text-transparent"
          style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
        >
          4.7
        </span>
        <StarRating stars={5} size="text-[2rem]" />
      </div>
      </Container>

      {/* Carrusel full-width con fade en los bordes */}
      <div
        style={{
          maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        }}
      >
        <div className="reviews-track flex gap-4 py-2">
          <ReviewTrack />
          <ReviewTrack />
        </div>
      </div>

    </section>
  );
}
