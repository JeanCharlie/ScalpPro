export interface NavLink {
  href:  string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: "/",        label: "Inicio" },
  { href: "/product", label: "Producto" },
  { href: "/contact", label: "Contacto" },
];
