"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import Container from "@/components/ui/Container";

interface TextSegment {
  text: string;
  bold?: boolean;
  accent?: boolean;
}

const description: TextSegment[] = [
  { text: "Terapia de luz roja", bold: true },
  { text: " y " },
  { text: "72 dientes redondeados", bold: true },
  { text: " estimulan la microcirculación del cuero cabelludo. El depósito de " },
  { text: "6 ml", accent: true },
  { text: " aplica aceites nutritivos uniformemente mientras masajeas. " },
  { text: "Resultados reales.", bold: true },
];

function renderSegments(segments: TextSegment[]) {
  return segments.map((seg, i) => {
    if (seg.bold) return <strong key={i}>{seg.text}</strong>;
    if (seg.accent) return <span key={i} className="text-brand font-semibold">{seg.text}</span>;
    return <span key={i}>{seg.text}</span>;
  });
}

const INITIAL_POSITION = 50;

export default function BeforeAfter() {
  const sliderRef      = useRef<HTMLDivElement>(null);
  const handleRef      = useRef<HTMLDivElement>(null);
  const afterWrapRef   = useRef<HTMLDivElement>(null);
  const afterImgRef    = useRef<HTMLDivElement>(null);
  const isDraggingRef  = useRef(false);

  /* Manipula el DOM directamente para evitar re-renders durante el drag */
  const applyPosition = useCallback((clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const pos  = Math.max(1, Math.min(99, ((clientX - rect.left) / rect.width) * 100));

    if (handleRef.current)   handleRef.current.style.left    = `${pos}%`;
    if (afterWrapRef.current) afterWrapRef.current.style.width = `${pos}%`;
    if (afterImgRef.current)  afterImgRef.current.style.width  = `${(100 * 100) / pos}%`;
  }, []);

  useEffect(() => {
    /* Posición inicial */
    if (handleRef.current)    handleRef.current.style.left    = `${INITIAL_POSITION}%`;
    if (afterWrapRef.current) afterWrapRef.current.style.width = `${INITIAL_POSITION}%`;
    if (afterImgRef.current)  afterImgRef.current.style.width  = "100%";

    const onMouseMove  = (e: MouseEvent)      => { if (isDraggingRef.current) applyPosition(e.clientX); };
    const onTouchMove  = (e: TouchEvent)      => { if (isDraggingRef.current) { e.preventDefault(); applyPosition(e.touches[0].clientX); } };
    const onDragEnd    = ()                   => { isDraggingRef.current = false; };

    document.addEventListener("mousemove",  onMouseMove);
    document.addEventListener("mouseup",    onDragEnd);
    document.addEventListener("touchmove",  onTouchMove, { passive: false });
    document.addEventListener("touchend",   onDragEnd);

    return () => {
      document.removeEventListener("mousemove",  onMouseMove);
      document.removeEventListener("mouseup",    onDragEnd);
      document.removeEventListener("touchmove",  onTouchMove);
      document.removeEventListener("touchend",   onDragEnd);
    };
  }, [applyPosition]);

  const startDrag = useCallback((clientX: number) => {
    isDraggingRef.current = true;
    applyPosition(clientX);
  }, [applyPosition]);

  return (
    <section className="bg-cream-dark py-20">
      <Container className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Contenido */}
        <div className="animate-fade-in-left flex flex-col justify-center text-center lg:text-left">
          <h2 className="font-display font-semibold tracking-tight leading-[1.2] text-ink mb-4 text-[clamp(3rem,6vw,4.25rem)]">
            Antes y{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)" }}
            >
              Después
            </span>
          </h2>
          <p className="font-body text-[0.9375rem] leading-[1.7] text-ink lg:max-w-[460px]">
            {renderSegments(description)}
          </p>
        </div>

        {/* Slider */}
        <div className="animate-fade-in-right">
          <div
            ref={sliderRef}
            className="relative rounded-[20px] overflow-hidden aspect-[3/4] max-h-[500px] select-none touch-none cursor-ew-resize mx-auto max-w-[600px]"
            style={{ boxShadow: "0 20px 50px rgba(92, 74, 109, 0.2)" }}
            onMouseDown={(e) => startDrag(e.clientX)}
            onTouchStart={(e) => startDrag(e.touches[0].clientX)}
          >
            {/* Imagen ANTES (fondo completo) */}
            <div className="absolute inset-0">
              <Image
                src="/images/home/before.png"
                alt="Antes — cabello sin tratar"
                fill
                sizes="(max-width: 1024px) 90vw, 50vw"
                className="object-cover object-center pointer-events-none"
              />
            </div>

            {/* Imagen DESPUÉS (clip dinámico) */}
            <div
              ref={afterWrapRef}
              className="absolute top-0 left-0 bottom-0 overflow-hidden"
            >
              <div ref={afterImgRef} className="absolute top-0 left-0 bottom-0">
                <Image
                  src="/images/home/after.png"
                  alt="Después — cabello revitalizado"
                  fill
                  sizes="(max-width: 1024px) 90vw, 50vw"
                  className="object-cover object-center pointer-events-none"
                />
              </div>
            </div>

            {/* Handle */}
            <div
              ref={handleRef}
              className="ba-handle absolute top-0 bottom-0 w-6 z-10 cursor-ew-resize flex items-center justify-center"
              style={{ transform: "translateX(-50%)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5C4A6D"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3 h-3 pointer-events-none relative z-10"
                aria-hidden="true"
              >
                <path d="M8 12H16M5 9l-3 3 3 3M19 9l3 3-3 3" />
              </svg>
            </div>

            {/* Etiquetas */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-between px-5 pointer-events-none z-[5]">
              <span className="font-body text-[0.9375rem] font-semibold text-white px-3 py-1.5 rounded-lg" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)", background: "rgba(0,0,0,0.4)" }}>
                Después
              </span>
              <span className="font-body text-[0.9375rem] font-semibold text-white px-3 py-1.5 rounded-lg" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)", background: "rgba(0,0,0,0.4)" }}>
                Antes
              </span>
            </div>
          </div>
        </div>

      </Container>
    </section>
  );
}
