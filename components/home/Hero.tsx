import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const features: string[] = [
  "Terapia de luz roja",
  "3 modos de masaje",
  "Aceite + masaje en uno",
  "Cabello más fuerte desde la raíz",
];

export default function Hero() {
  return (
    <section
      className="overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #F0EDE8 100%)" }}
    >
      <Container className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] min-h-screen">
      {/* Panel izquierdo: contenido */}
      <div className="flex flex-col justify-center py-16 text-center lg:text-left">
        <span className="font-body text-[0.8125rem] font-semibold tracking-[0.15em] uppercase text-brand mb-6">
          Electric scalp care
        </span>

        <h1 className="font-display font-bold leading-[1.1] tracking-tight text-ink mb-6 text-[clamp(2.75rem,4.5vw,4rem)]">
          Revitaliza tu cuero cabelludo.
        </h1>

        <ul className="list-none mb-10">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-center justify-center lg:justify-start gap-4 py-2.5 border-b border-brand/10 last:border-0 font-body text-[1.125rem] font-medium text-ink"
            >
              <span
                className="shrink-0 w-2 h-2 rounded-full bg-brand"
                aria-hidden="true"
              />
              {feature}
            </li>
          ))}
        </ul>

        <Link
          href="/product"
          className="inline-block self-center lg:self-start px-10 py-5 font-body text-lg font-semibold text-ivory bg-brand rounded-xl transition-all duration-300 hover:bg-brand-dark hover:-translate-y-0.5"
          style={{ boxShadow: "0 4px 20px rgba(92, 74, 109, 0.35)" }}
        >
          Ver producto
        </Link>
      </div>

      {/* Panel derecho: imagen del producto */}
      <div className="flex items-center justify-center p-12 min-h-[50vh] lg:min-h-0">
        <div className="relative w-full max-w-sm lg:max-w-md aspect-[3/4] animate-float-up">
          <Image
            src="/images/home/hero.png"
            alt="ScalpPro Massager"
            fill
            sizes="(max-width: 1024px) 80vw, 45vw"
            className="object-contain"
            priority
            style={{ filter: "drop-shadow(0 32px 64px rgba(92, 74, 109, 0.2))" }}
          />
        </div>
      </div>
      </Container>
    </section>
  );
}
