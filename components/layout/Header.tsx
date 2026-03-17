import Link from "next/link";
import Image from "next/image";
import CartIcon from "./CartIcon";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="sticky top-10 z-40 bg-cream/95 backdrop-blur-md border-b border-brand/10">
      <div className="max-w-[1200px] mx-auto px-6 h-[57px] flex items-center justify-between gap-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 hover:opacity-80 transition-opacity duration-200"
          aria-label="ScalpPro — ir al inicio"
        >
          <Image
            src="/images/logo.png"
            alt="ScalpPro logo"
            width={64}
            height={64}
            className="object-contain"
          />
          <span className="font-display text-2xl font-bold text-ink">
            ScalpPro
          </span>
        </Link>

        {/* Nav desktop */}
        <div className="hidden md:flex flex-1 justify-center">
          <NavLinks />
        </div>

        {/* Acciones */}
        <div className="flex items-center gap-1 shrink-0">
          <CartIcon />
          <MobileMenu />
        </div>

      </div>
    </header>
  );
}
