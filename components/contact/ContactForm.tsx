"use client";

import { useState } from "react";
import { ContactFormData } from "@/types";

const SUBJECTS = [
  "Consulta sobre el producto",
  "Estado de mi pedido",
  "Devolución o cambio",
  "Problema técnico",
  "Otro",
];

type FormStatus = "idle" | "sending" | "success" | "error";

const EMPTY: ContactFormData = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form,   setForm]   = useState<ContactFormData>(EMPTY);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  function validate(): boolean {
    const e: Partial<ContactFormData> = {};
    if (!form.name.trim())                          e.name    = "El nombre es obligatorio.";
    if (!form.email.trim())                         e.email   = "El email es obligatorio.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                                    e.email   = "Introduce un email válido.";
    if (!form.subject)                              e.subject = "Selecciona un asunto.";
    if (form.message.trim().length < 10)            e.message = "El mensaje debe tener al menos 10 caracteres.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    /* Simulación de envío — sustituir por fetch real */
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
    setForm(EMPTY);
  }

  const field = (id: keyof ContactFormData) =>
    `w-full px-4 py-3 rounded-xl border font-body text-base text-ink bg-ivory transition-colors duration-200 outline-none
     ${errors[id]
       ? "border-red-400 focus:border-red-500"
       : "border-brand/20 focus:border-brand"
     }`;

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-center justify-center gap-5 py-16 px-8 rounded-2xl text-center"
        style={{ background: "rgba(92,74,109,0.05)", border: "1px solid rgba(92,74,109,0.15)" }}
      >
        <span className="text-5xl">✉️</span>
        <h3 className="font-display text-2xl font-semibold text-ink">
          ¡Mensaje enviado!
        </h3>
        <p className="font-body text-[0.9375rem] text-ink/70 max-w-[360px]">
          Gracias por contactarnos. Te responderemos en menos de <strong>24 horas</strong>.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 px-6 py-2.5 rounded-xl font-body text-sm font-semibold text-ivory transition-all duration-200 hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg, #5C4A6D, #7D4A6A)" }}
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

      {/* Nombre + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="font-body text-sm font-semibold text-ink">
            Nombre <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            type="text"
            placeholder="Tu nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={field("name")}
            autoComplete="name"
          />
          {errors.name && <p className="font-body text-xs text-red-500">{errors.name}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="font-body text-sm font-semibold text-ink">
            Email <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="tu@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={field("email")}
            autoComplete="email"
          />
          {errors.email && <p className="font-body text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      {/* Asunto */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="font-body text-sm font-semibold text-ink">
          Asunto <span className="text-brand">*</span>
        </label>
        <select
          id="subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className={`${field("subject")} cursor-pointer`}
        >
          <option value="" disabled>Selecciona un asunto…</option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.subject && <p className="font-body text-xs text-red-500">{errors.subject}</p>}
      </div>

      {/* Mensaje */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="font-body text-sm font-semibold text-ink">
          Mensaje <span className="text-brand">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="¿En qué podemos ayudarte?"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${field("message")} resize-none`}
        />
        {errors.message && <p className="font-body text-xs text-red-500">{errors.message}</p>}
      </div>

      {status === "error" && (
        <p className="font-body text-sm text-red-500 text-center">
          Algo salió mal. Por favor inténtalo de nuevo.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-4 rounded-xl font-body text-base font-semibold text-ivory transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
        style={{
          background:  "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)",
          boxShadow:   "0 4px 20px rgba(92,74,109,0.3)",
        }}
      >
        {status === "sending" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
