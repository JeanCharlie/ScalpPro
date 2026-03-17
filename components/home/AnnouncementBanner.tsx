import React, { Fragment } from "react";

interface BannerEntry {
  text: string;
  isHighlight: boolean;
}

const entries: BannerEntry[] = [
  { text: "Envío gratis en pedidos +30€", isHighlight: false },
  { text: "50% de descuento hoy", isHighlight: true },
  { text: "Entrega en 5–7 días", isHighlight: false },
  { text: "Devoluciones gratis", isHighlight: false },
];

/* pr-8 = mismo valor que gap-8, así el ancho del bloque incluye
   el espacio de cierre y -50% aterriza exacto en el inicio del bloque 2. */
function BannerItems() {
  return (
    <span className="inline-flex items-center gap-8 pr-8 shrink-0">
      {entries.map((entry, index) => (
        <Fragment key={index}>
          <span className={`shrink-0 ${entry.isHighlight ? "font-bold text-highlight" : ""}`}>
            {entry.text}
          </span>
          <span className="shrink-0 opacity-50 font-normal" aria-hidden="true">•</span>
        </Fragment>
      ))}
    </span>
  );
}

const MARQUEE_COUNT = 6;

export default function AnnouncementBanner() {
  return (
    <div
      className="sticky top-0 z-50 overflow-hidden py-2.5 whitespace-nowrap text-ivory text-sm font-medium tracking-wide font-body"
      style={{
        background: "linear-gradient(90deg, #5A3A4A 0%, #7D4A6A 50%, #5A3A4A 100%)",
      }}
      aria-label="Ofertas y envíos"
    >
      <div
        className="inline-flex animate-marquee hover:[animation-play-state:paused]"
        style={{ "--marquee-count": MARQUEE_COUNT } as React.CSSProperties}
      >
        {Array.from({ length: MARQUEE_COUNT }, (_, i) => (
          <BannerItems key={i} />
        ))}
      </div>
    </div>
  );
}
