import { product } from "@/data/product";
import ProductHero from "@/components/product/ProductHero";
import Specs from "@/components/product/Specs";
import Steps from "@/components/product/Steps";
import TrustBenefits from "@/components/shared/TrustBenefits";
import BeforeAfter from "@/components/shared/BeforeAfter";
import Reviews from "@/components/shared/Reviews";
import FAQ from "@/components/shared/FAQ";

export const metadata = {
  title: `${product.name} — ScalpPro`,
  description: product.description,
};

export default function ProductPage() {
  return (
    <main>
      <ProductHero product={product} />
      <TrustBenefits />
      <Steps />
      <BeforeAfter />
      <Specs />
      <FAQ />
      <Reviews />
    </main>
  );
}
