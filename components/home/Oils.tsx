import Image from "next/image";
import Container from "@/components/ui/Container";

const features: string[] = [
  "Depósito extraíble de 6 ml",
  "Aplicación uniforme con las bolas guía",
  "Fácil de limpiar y rellenar",
  "Sin mancharse las manos",
];

export default function Oils() {
  return (
    <section className="bg-cream-dark py-20">
      <Container className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Imagen — izquierda en desktop, arriba en mobile */}
        <div
          className="animate-fade-in-left relative rounded-3xl overflow-hidden aspect-[4/5] max-h-[520px]"
          style={{ boxShadow: "0 20px 50px rgba(92, 74, 109, 0.18)" }}
        >
          <Image
            src="/images/home/oil.png"
            alt="Depósito de 6 ml para aceites del masajeador"
            fill
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Contenido — derecha en desktop, abajo en mobile */}
        <div className="animate-fade-in-right flex flex-col justify-center text-center lg:text-left">
          <span className="font-body text-[0.9375rem] font-semibold tracking-[0.12em] uppercase text-brand mb-4">
            Depósito integrado
          </span>

          <h2 className="font-display font-semibold tracking-tight leading-[1.2] text-ink mb-5 text-[clamp(2.75rem,5vw,4rem)]">
            Aceites + masaje{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              en uno
            </span>
          </h2>

          <p className="font-body text-[0.9375rem] leading-[1.75] text-ink lg:max-w-[480px]">
            Depósito extraíble de{" "}
            <span className="text-brand font-semibold">6 ml</span>{" "}
            para aplicar tus aceites favoritos directamente en el cuero cabelludo,
            mientras las bolas guía los distribuyen de forma uniforme.
          </p>

          <ul className="mt-6 flex flex-col gap-3">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-center justify-center lg:justify-start gap-3 font-body text-[1.0625rem] text-ink"
              >
                <span className="text-brand font-bold text-xl leading-none" aria-hidden="true">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

      </Container>
    </section>
  );
}
