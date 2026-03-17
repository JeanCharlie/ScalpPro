import ContactForm from "@/components/contact/ContactForm";
import Container from "@/components/ui/Container";

export const metadata = {
  title: "Contacto — ScalpPro",
  description: "¿Tienes alguna pregunta? Escríbenos y te responderemos en menos de 24 horas.",
};

const INFO = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: "Email",
    value: "contacto@scalpro.com",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Horario",
    value: "Lun–Vie, 9:00–18:00",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    label: "Respuesta",
    value: "Menos de 24 horas",
  },
];

export default function ContactPage() {
  return (
    <main className="bg-cream min-h-screen py-16 lg:py-24">
      <Container size="medium">

        {/* Header */}
        <header className="text-center mb-12">
          <span className="font-body text-[0.8125rem] font-semibold tracking-[0.15em] uppercase text-brand">
            Atención al cliente
          </span>
          <h1 className="font-display font-bold text-ink text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] tracking-tight mt-3 mb-4">
            ¿En qué podemos{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              ayudarte?
            </span>
          </h1>
          <p className="font-body text-[0.9375rem] text-ink/60 max-w-[480px] mx-auto">
            Escríbenos y te responderemos lo antes posible.
          </p>
        </header>

        {/* Info pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {INFO.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 px-5 py-4 rounded-2xl"
              style={{
                background:  "rgba(92,74,109,0.06)",
                border:      "1px solid rgba(92,74,109,0.1)",
              }}
            >
              <div className="shrink-0 w-11 h-11 flex items-center justify-center rounded-xl text-brand"
                style={{ background: "rgba(92,74,109,0.1)" }}>
                {item.icon}
              </div>
              <div>
                <p className="font-body text-xs font-semibold tracking-wide uppercase text-brand/70">
                  {item.label}
                </p>
                <p className="font-body text-sm font-medium text-ink">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Formulario */}
        <div
          className="rounded-2xl p-8 lg:p-10"
          style={{
            background:  "#FFFCF8",
            boxShadow:   "0 8px 40px rgba(92,74,109,0.1)",
            border:      "1px solid rgba(92,74,109,0.08)",
          }}
        >
          <ContactForm />
        </div>

      </Container>
    </main>
  );
}
