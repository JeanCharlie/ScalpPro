import Image from "next/image";
import Container from "@/components/ui/Container";

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "630nm", label: "Longitud de onda óptima" },
  { value: "3–5mm", label: "Penetración en folículos" },
];

export default function Science() {
  return (
    <section className="bg-cream-dark py-20">
      <Container className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Imagen */}
        <div
          className="animate-fade-in-left relative rounded-3xl overflow-hidden aspect-[4/3] max-h-[420px]"
          style={{ boxShadow: "0 20px 50px rgba(92, 74, 109, 0.18)" }}
        >
          <Image
            src="/images/home/the_science_behind.png"
            alt="Luz infrarroja de 630nm penetrando en el folículo capilar"
            fill
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Contenido */}
        <div className="animate-fade-in-right flex flex-col justify-center text-center lg:text-left">
          <span className="font-body text-[0.9375rem] font-semibold tracking-[0.12em] uppercase text-brand mb-4">
            Tecnología infrarroja
          </span>

          <h2 className="font-display font-semibold tracking-tight leading-[1.2] text-ink mb-5 text-[clamp(2.75rem,5vw,4rem)]">
            La ciencia detrás de{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              cada masaje
            </span>
          </h2>

          <p className="font-body text-[0.9375rem] leading-[1.75] text-ink mb-4 lg:max-w-[480px]">
            La luz infrarroja de{" "}
            <span className="text-brand font-semibold">630nm</span>{" "}
            penetra de 3 a 5mm en los folículos capilares. Regula el equilibrio
            de agua y aceite del cuero cabelludo y activa los folículos para un
            cabello más fuerte desde la raíz.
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

      </Container>
    </section>
  );
}
