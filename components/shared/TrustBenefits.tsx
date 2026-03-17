import Container from "@/components/ui/Container";

interface TrustCard {
  id:         string;
  title:      string;
  delayClass: string;
  icon:       React.ReactNode;
}

const trustCards: TrustCard[] = [
  {
    id:         "shipping",
    title:      "Envío gratis",
    delayClass: "benefit-badge-delay-1",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
  },
  {
    id:         "returns",
    title:      "Devoluciones gratis",
    delayClass: "benefit-badge-delay-2",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id:         "customers",
    title:      "Clientes satisfechos",
    delayClass: "benefit-badge-delay-3",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function TrustBenefits() {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #3D2B4A 0%, #5C4A6D 50%, #3D2B4A 100%)",
      }}
      className="py-16"
    >
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trustCards.map((card) => (
            <article
              key={card.id}
              className={`benefit-badge ${card.delayClass} rounded-[20px] px-7 py-8 flex flex-col items-center text-center border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/20`}
              style={{
                background: "rgba(255,255,255,0.07)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
                backdropFilter: "blur(8px)",
              }}
            >
              <div
                className="w-16 h-16 mb-5 flex items-center justify-center rounded-2xl text-highlight"
                style={{ background: "rgba(255,212,163,0.15)" }}
              >
                {card.icon}
              </div>
              <h3 className="font-body text-lg font-semibold tracking-[0.08em] uppercase text-ivory leading-snug">
                {card.title}
              </h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
