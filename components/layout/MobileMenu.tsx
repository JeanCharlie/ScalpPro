"use client";

import { useEffect, useRef, useState } from "react";
import NavLinks from "./NavLinks";

export default function MobileMenu() {
  const [isOpen,    setIsOpen]    = useState(false);
  const [panelTop,  setPanelTop]  = useState(97);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = () => setIsOpen(false);

  /* Calcula la posición real del borde inferior del header al abrir */
  useEffect(() => {
    if (!isOpen) return;
    const header = buttonRef.current?.closest("header");
    if (header) {
      setPanelTop(header.getBoundingClientRect().bottom);
    }
  }, [isOpen]);

  /* Bloquea el scroll del body cuando el menú está abierto */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* Cierra el menú con Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Botón hamburguesa */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-brand/10 transition-colors duration-200 cursor-pointer"
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
      >
        {isOpen ? (
          /* X */
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-ink" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          /* Hamburguesa */
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-ink" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        )}
      </button>

      {/* Overlay + panel deslizante */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-ink/30 backdrop-blur-sm"
            style={{ top: panelTop }}
            onClick={close}
            aria-hidden="true"
          />

          {/* Panel */}
          <div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="md:hidden fixed left-0 right-0 z-50 bg-cream border-b border-brand/10 px-6 py-8 shadow-[0_8px_32px_rgba(92,74,109,0.15)]"
            style={{ top: panelTop }}
          >
            <NavLinks
              onNavigate={close}
              className="flex flex-col gap-1"
              linkClassName="font-body text-xl text-ink/75 hover:text-brand py-3 border-b border-brand/10 transition-colors duration-200"
              activeLinkClassName="font-body text-xl text-brand font-semibold py-3 border-b border-brand/10"
            />
          </div>
        </>
      )}
    </>
  );
}
