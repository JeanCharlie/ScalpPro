import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Carrito — ScalpPro",
  description: "Revisa los productos en tu carrito y finaliza tu compra.",
};

export default function CartPage() {
  return (
    <main className="bg-cream min-h-screen py-12 lg:py-20">
      <Container>
        <header className="mb-10">
          <h1 className="font-display font-bold text-ink text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight">
            Tu carrito
          </h1>
        </header>
        <CartView />
      </Container>
    </main>
  );
}
