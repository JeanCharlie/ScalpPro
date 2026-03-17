import Image from "next/image";
import Container from "@/components/ui/Container";

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "72", label: "Dientes redondeados" },
  { value: "8",  label: "Bolas guía" },
];

export default function Technology() {
  return (
    <section className="bg-cream py-20">
      <Container className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Contenido — izquierda en desktop, abajo en mobile */}
        <div className="animate-fade-in-left flex flex-col justify-center text-center lg:text-left">
          <span className="font-body text-[0.9375rem] font-semibold tracking-[0.12em] uppercase text-brand mb-4">
            Diseño del cepillo
          </span>

          <h2 className="font-display font-semibold tracking-tight leading-[1.2] text-ink mb-5 text-[clamp(2.75rem,5vw,4rem)]">
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              72 dientes
            </span>{" "}
            + 8 guías
          </h2>

          <p className="font-body text-[0.9375rem] leading-[1.75] text-ink mb-4 lg:max-w-[480px]">
            <strong>72 dientes redondeados</strong> para un masaje profundo sin dañar el cuero cabelludo.{" "}
            <strong>8 bolas guía</strong> que distribuyen el aceite de forma uniforme en cada pasada.{" "}
            Tecnología diseñada para una sensación{" "}
            <span className="text-brand font-semibold">real y efectiva</span>.
          </p>

          <div className="flex gap-8 mt-6 justify-center lg:justify-start flex-wrap">
            {stats.map((stat) => (
              <div key={stat.value} className="text-left">
                <div className="font-display text-[2rem] font-bold text-brand leading-[1.2]">
                  {stat.value}
                </div>
                <div className="font-body text-[0.9375rem] text-ink opacity-85">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Imagen — derecha en desktop, arriba en mobile */}
        <div
          className="animate-fade-in-right order-first lg:order-last relative rounded-3xl overflow-hidden aspect-square max-h-[480px]"
          style={{ boxShadow: "0 20px 50px rgba(92, 74, 109, 0.18)" }}
        >
          <Image
            src="/images/home/technology.jpg"
            alt="Cabezal del cepillo con 72 dientes y 8 bolas guía"
            fill
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="object-cover"
          />
        </div>

      </Container>
    </section>
  );
}
