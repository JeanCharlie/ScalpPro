"use client";

import Image from "next/image";
import { useState, useCallback } from "react";
import { useCartStore } from "@/store/cart.store";
import { Product } from "@/types";

interface ProductHeroProps {
  product: Product;
}

function StarRating({ rating }: { rating: number }) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: full  }).map((_, i) => <span key={`f${i}`} className="text-[#e6b800] text-lg">★</span>)}
      {half &&                                       <span               className="text-[#e6b800] text-lg">★</span>}
      {Array.from({ length: empty }).map((_, i) => <span key={`e${i}`} className="text-[#e6b800]/30 text-lg">★</span>)}
    </span>
  );
}

export default function ProductHero({ product }: ProductHeroProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity,    setQuantity]    = useState(1);
  const [added,    setAdded]    = useState(false);

  const addItem = useCartStore((s) => s.addItem);

  const discount = Math.round(
    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
  );

  const handleAddToCart = useCallback(() => {
    addItem({
      productId:    product.id,
      variantId:    "default",
      variantLabel: "",
      name:         product.name,
      price:        product.price,
      image:        product.images[0],
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }, [addItem, product, quantity]);

  const prev = () => setActiveImage((i) => (i === 0 ? product.images.length - 1 : i - 1));
  const next = () => setActiveImage((i) => (i === product.images.length - 1 ? 0 : i + 1));

  return (
    <section className="bg-cream py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* ── CARRUSEL ── */}
          <div className="flex flex-col gap-4">

            {/* Imagen principal */}
            <div
              className="relative rounded-2xl overflow-hidden bg-cream-dark aspect-square"
              style={{ boxShadow: "0 16px 48px rgba(92,74,109,0.14)" }}
            >
              <Image
                key={activeImage}
                src={product.images[activeImage].src}
                alt={product.images[activeImage].alt}
                fill
                sizes="(max-width: 1024px) 90vw, 50vw"
                className="object-contain p-6 transition-opacity duration-300"
                priority
              />

              {/* Flechas */}
              <button
                onClick={prev}
                aria-label="Imagen anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-ivory/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-ivory transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="#5C4A6D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <button
                onClick={next}
                aria-label="Imagen siguiente"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-ivory/80 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-ivory transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="#5C4A6D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M9 18l6-6-6-6"/></svg>
              </button>

              {/* Badge descuento */}
              <span
                className="absolute top-4 left-4 px-2.5 py-1 rounded-lg font-body text-sm font-bold text-ivory"
                style={{ background: "linear-gradient(135deg, #5C4A6D, #7D4A6A)" }}
              >
                -{discount}%
              </span>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  aria-label={img.alt}
                  className={`shrink-0 w-[72px] h-[72px] rounded-xl overflow-hidden border-2 transition-all duration-200 bg-cream-dark ${
                    i === activeImage
                      ? "border-brand shadow-[0_0_0_1px_rgba(92,74,109,0.4)]"
                      : "border-transparent hover:border-brand/40"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={72}
                    height={72}
                    className="object-contain w-full h-full p-1"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ── INFORMACIÓN ── */}
          <div className="flex flex-col gap-5">

            {/* Marca */}
            <span className="font-body text-[0.8125rem] font-semibold tracking-[0.15em] uppercase text-brand">
              ScalpPro
            </span>

            {/* Título */}
            <h1 className="font-display font-bold leading-[1.1] tracking-tight text-ink text-[clamp(2rem,4vw,2.75rem)]">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2.5">
              <StarRating rating={product.rating} />
              <span className="font-body text-sm text-ink/60">
                {product.rating} · {product.reviewCount.toLocaleString("es-ES")} reseñas
              </span>
            </div>

            {/* Precio */}
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-display text-[2rem] font-bold text-ink">
                {product.price.toFixed(2)} {product.currency}
              </span>
              <span className="font-body text-lg text-ink/40 line-through">
                {product.compareAtPrice.toFixed(2)} {product.currency}
              </span>
              <span
                className="px-2.5 py-1 rounded-md font-body text-sm font-bold text-ivory"
                style={{ background: "linear-gradient(135deg, #5C4A6D, #7D4A6A)" }}
              >
                Oferta
              </span>
            </div>

            <p className="font-body text-sm text-ink/50">
              IVA incluido.{" "}
              <span className="underline cursor-pointer hover:text-brand transition-colors">
                Gastos de envío
              </span>{" "}
              calculados al finalizar la compra.
            </p>

            {/* Tagline */}
            <div
              className="px-5 py-4 rounded-xl border-l-4 border-brand font-body text-base text-ink leading-[1.6]"
              style={{ background: "rgba(92,74,109,0.06)" }}
            >
              <p className="font-semibold text-brand mb-1">{product.tagline}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                {product.features.map((f) => (
                  <span key={f} className="flex items-center gap-1.5 text-sm text-ink/80">
                    <span className="text-brand font-bold">✓</span> {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Entrega */}
            <p className="font-body text-sm text-ink/70 flex items-center gap-2">
              <span>📦</span>
              El producto llega en{" "}
              <strong className="text-ink">{product.deliveryDays}</strong>
            </p>

            {/* Cantidad */}
            <div>
              <p className="font-body text-sm font-semibold text-ink mb-2.5">Cantidad</p>
              <div className="inline-flex items-center border border-brand/20 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Reducir cantidad"
                  className="w-11 h-11 flex items-center justify-center font-body text-xl text-ink hover:bg-brand/5 transition-colors"
                >
                  −
                </button>
                <span className="w-10 text-center font-body text-base font-semibold text-ink">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar cantidad"
                  className="w-11 h-11 flex items-center justify-center font-body text-xl text-ink hover:bg-brand/5 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Botones CTA */}
            <div className="flex flex-col gap-3 pt-1">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 rounded-xl font-body text-base font-semibold border-2 border-brand text-brand transition-all duration-200 hover:bg-brand hover:text-ivory"
              >
                {added ? "✓ Añadido al carrito" : "Añadir al carrito"}
              </button>
              <button
                className="w-full py-4 rounded-xl font-body text-base font-semibold text-ivory transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background:  "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)",
                  boxShadow:   "0 4px 20px rgba(92,74,109,0.35)",
                }}
              >
                Comprar ahora
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
