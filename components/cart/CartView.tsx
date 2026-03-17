"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart.store";
import { CartItem } from "@/types";
import { useEffect, useState } from "react";

function QuantityStepper({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem     = useCartStore((s) => s.removeItem);

  return (
    <div className="inline-flex items-center border border-brand/20 rounded-xl overflow-hidden">
      <button
        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
        aria-label="Reducir cantidad"
        className="w-9 h-9 flex items-center justify-center font-body text-lg text-ink hover:bg-brand/5 transition-colors"
      >
        −
      </button>
      <span className="w-8 text-center font-body text-sm font-semibold text-ink">
        {item.quantity}
      </span>
      <button
        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
        aria-label="Aumentar cantidad"
        className="w-9 h-9 flex items-center justify-center font-body text-lg text-ink hover:bg-brand/5 transition-colors"
      >
        +
      </button>
    </div>
  );
}

function CartRow({ item }: { item: CartItem }) {
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <li className="flex gap-5 py-6 border-b border-brand/10 last:border-0">
      {/* Imagen */}
      <div
        className="shrink-0 w-24 h-24 rounded-xl overflow-hidden bg-cream-dark relative"
        style={{ boxShadow: "0 4px 16px rgba(92,74,109,0.1)" }}
      >
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="96px"
          className="object-contain p-2"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-ink leading-snug">
              {item.name}
            </h3>
            {item.variantLabel && (
              <p className="font-body text-sm text-ink/50 mt-0.5">{item.variantLabel}</p>
            )}
          </div>
          <button
            onClick={() => removeItem(item.productId, item.variantId)}
            aria-label={`Eliminar ${item.name}`}
            className="shrink-0 text-ink/30 hover:text-red-400 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 flex-wrap">
          <QuantityStepper item={item} />
          <span className="font-display text-lg font-semibold text-ink">
            {(item.price * item.quantity).toFixed(2)} €
          </span>
        </div>
      </div>
    </li>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
      <span className="text-6xl">🛒</span>
      <h2 className="font-display text-2xl font-semibold text-ink">
        Tu carrito está vacío
      </h2>
      <p className="font-body text-[0.9375rem] text-ink/60 max-w-[320px]">
        Aún no has añadido ningún producto. ¡Descubre el ScalpPro Massager!
      </p>
      <Link
        href="/product"
        className="px-8 py-4 rounded-xl font-body text-base font-semibold text-ivory transition-all duration-200 hover:-translate-y-0.5"
        style={{
          background: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)",
          boxShadow:  "0 4px 20px rgba(92,74,109,0.3)",
        }}
      >
        Ver producto
      </Link>
    </div>
  );
}

export default function CartView() {
  const items      = useCartStore((s) => s.items);
  const clearCart  = useCartStore((s) => s.clearCart);
  const hydrated   = useCartStore((s) => s.totalItems);
  const [ready, setReady] = useState(false);

  useEffect(() => { setReady(true); }, []);

  if (!ready) return null;

  if (items.length === 0) return <EmptyCart />;

  const subtotal  = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping  = subtotal >= 30 ? 0 : 3.99;
  const total     = subtotal + shipping;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-start">

      {/* Lista de productos */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: "#FFFCF8",
          boxShadow:  "0 8px 40px rgba(92,74,109,0.08)",
          border:     "1px solid rgba(92,74,109,0.08)",
        }}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-brand/10">
          <h2 className="font-display text-xl font-semibold text-ink">
            Mi carrito
          </h2>
          <button
            onClick={clearCart}
            className="font-body text-sm text-ink/40 hover:text-red-400 transition-colors"
          >
            Vaciar carrito
          </button>
        </div>
        <ul className="px-6">
          {items.map((item) => (
            <CartRow key={`${item.productId}-${item.variantId}`} item={item} />
          ))}
        </ul>
      </div>

      {/* Resumen */}
      <div
        className="rounded-2xl p-6 sticky top-[100px]"
        style={{
          background: "#FFFCF8",
          boxShadow:  "0 8px 40px rgba(92,74,109,0.08)",
          border:     "1px solid rgba(92,74,109,0.08)",
        }}
      >
        <h2 className="font-display text-xl font-semibold text-ink mb-6">
          Resumen del pedido
        </h2>

        <div className="flex flex-col gap-3 font-body text-base text-ink">
          <div className="flex justify-between">
            <span className="text-ink/70">Subtotal</span>
            <span className="font-medium">{subtotal.toFixed(2)} €</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink/70">Envío</span>
            {shipping === 0
              ? <span className="text-brand font-semibold">Gratis</span>
              : <span className="font-medium">{shipping.toFixed(2)} €</span>
            }
          </div>
          {shipping > 0 && (
            <p className="text-sm text-ink/50">
              Añade <strong>{(30 - subtotal).toFixed(2)} €</strong> más para envío gratis.
            </p>
          )}
        </div>

        <div className="border-t border-brand/10 mt-4 pt-4 flex justify-between font-display text-xl font-bold text-ink">
          <span>Total</span>
          <span>{total.toFixed(2)} €</span>
        </div>

        <p className="font-body text-xs text-ink/40 mt-1 text-right">IVA incluido</p>

        <button
          className="mt-6 w-full py-4 rounded-xl font-body text-base font-semibold text-ivory transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: "linear-gradient(135deg, #5C4A6D 0%, #7D4A6A 100%)",
            boxShadow:  "0 4px 20px rgba(92,74,109,0.3)",
          }}
        >
          Finalizar compra
        </button>

        <Link
          href="/product"
          className="mt-3 block text-center font-body text-sm text-brand hover:underline"
        >
          ← Seguir comprando
        </Link>
      </div>

    </div>
  );
}
