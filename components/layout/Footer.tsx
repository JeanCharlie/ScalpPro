import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav";

const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.87a8.18 8.18 0 004.78 1.52V7.03a4.85 4.85 0 01-1.01-.34z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory/80">

      {/* Cuerpo del footer */}
      <div className="max-w-[1200px] mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Marca */}
        <div>
          <Link href="/" className="font-display text-2xl font-bold text-ivory hover:text-highlight transition-colors duration-200">
            ScalpPro
          </Link>
          <p className="mt-3 font-body text-base leading-relaxed text-ivory/60">
            El masajeador de cuero cabelludo definitivo. Estimula, cuida y transforma tu cabello desde la raíz.
          </p>
        </div>

        {/* Navegación */}
        <div>
          <h3 className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-ivory/40 mb-5">
            Navegación
          </h3>
          <nav className="flex flex-col gap-3" aria-label="Navegación del footer">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-base text-ivory/70 hover:text-ivory transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/cart"
              className="font-body text-base text-ivory/70 hover:text-ivory transition-colors duration-200"
            >
              Carrito
            </Link>
          </nav>
        </div>

        {/* Redes sociales */}
        <div>
          <h3 className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-ivory/40 mb-5">
            Síguenos
          </h3>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-ivory/10 text-ivory/70 hover:bg-brand hover:text-ivory transition-all duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Barra de copyright */}
      <div className="border-t border-ivory/10">
        <div className="max-w-[1200px] mx-auto px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-sm text-ivory/40">
            © {year} ScalpPro. Todos los derechos reservados.
          </p>
          <p className="font-body text-sm text-ivory/30">
            Hecho con Next.js & Tailwind CSS
          </p>
        </div>
      </div>

    </footer>
  );
}
