# ScalpPro Massager — Proyecto de práctica

> **Aviso:** Este es un proyecto de práctica frontend. No está orientado a producción real ni incluye pasarela de pagos, backend ni procesamiento de pedidos. Su objetivo es practicar arquitectura de aplicaciones e-commerce con tecnologías modernas.

Simulación de una tienda Shopify de producto único construida con Next.js 15, TypeScript estricto y Tailwind CSS v4.

---

## Tecnologías

| Tecnología | Versión | Uso |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | Framework principal (App Router) |
| [React](https://react.dev) | 19 | UI |
| [TypeScript](https://www.typescriptlang.org) | 5 | Tipado estricto, sin `any` |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Estilos utility-first + tema custom |
| [Zustand](https://zustand-demo.pmnd.rs) | 5 | Estado global del carrito (persiste en `localStorage`) |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | — | Composición de clases |

---

## Páginas

| Ruta | Descripción |
|---|---|
| `/` | Home con todas las secciones de marketing |
| `/product` | Página de producto con carrusel, precio y CTA |
| `/cart` | Carrito de compra (sin checkout real) |
| `/contact` | Formulario de contacto con validación client-side |

---

## Estructura del proyecto

```
scalp-massager/
├── app/
│   ├── layout.tsx          # Layout raíz: banner + header + footer
│   ├── page.tsx            # Home
│   ├── product/page.tsx    # Página de producto
│   ├── cart/page.tsx       # Carrito
│   ├── contact/page.tsx    # Contacto
│   └── globals.css         # Variables de tema, keyframes, utilidades globales
│
├── components/
│   ├── layout/             # Header, Footer, CartIcon, MobileMenu, NavLinks
│   ├── home/               # Secciones exclusivas del home
│   │   ├── AnnouncementBanner.tsx
│   │   ├── Hero.tsx
│   │   ├── Benefits.tsx
│   │   ├── Science.tsx
│   │   ├── TripleEfficacy.tsx
│   │   ├── Technology.tsx
│   │   ├── Oils.tsx
│   │   └── Modes.tsx
│   ├── product/            # Secciones exclusivas de la página de producto
│   │   ├── ProductHero.tsx
│   │   ├── Specs.tsx
│   │   └── Steps.tsx
│   ├── shared/             # Secciones reutilizadas en home y producto
│   │   ├── TrustBenefits.tsx
│   │   ├── BeforeAfter.tsx
│   │   ├── Reviews.tsx
│   │   └── FAQ.tsx
│   ├── cart/
│   │   └── CartView.tsx
│   ├── contact/
│   │   └── ContactForm.tsx
│   └── ui/
│       └── Container.tsx   # Wrapper de ancho máximo reutilizable
│
├── data/
│   └── product.ts          # Datos estáticos del producto
├── hooks/
│   └── useCart.ts          # Hook hydration-safe para Zustand + SSR
├── store/
│   └── cart.store.ts       # Store Zustand con persistencia en localStorage
├── types/
│   └── index.ts            # Interfaces TypeScript (Product, CartItem…)
└── lib/
    ├── nav.ts              # Links de navegación
    └── utils.ts            # Helpers (cn, formatPrice…)
```

---

## Decisiones de arquitectura

- **Server Components por defecto.** Solo se marca `"use client"` en componentes interactivos (carrito, menú móvil, acordeones, slider antes/después).
- **Separación de componentes por alcance.** `components/home` para secciones exclusivas del home, `components/product` para las de la página de producto y `components/shared` para las que aparecen en ambas.
- **Zustand con `persist`.** El carrito sobrevive a recargas de página vía `localStorage`. Se usa un hook `useCart` con guard de hidratación para evitar errores SSR.
- **`Container` centralizado.** Todas las secciones usan el mismo `<Container>` (`wide` 1200px / `medium` 900px / `narrow` 720px) para garantizar alineación consistente.
- **Animaciones en `globals.css`.** Los `@keyframes` (`marquee`, `float-up`, `fade-in-up/left/right`) se definen una sola vez y se usan como clases utilitarias. Se respeta `prefers-reduced-motion`.

---

## Arrancar el proyecto

```bash
npm install
npm run dev
```

La aplicación corre en [http://localhost:3737](http://localhost:3737).

```bash
npm run build   # Compilar para producción
npm run start   # Servir build de producción
npm run lint    # Linter ESLint
```

---

## Qué NO incluye (por ser práctica)

- Pasarela de pagos ni integración con Stripe, PayPal, etc.
- Backend, base de datos ni API real.
- Autenticación de usuarios.
- Gestión real de inventario o pedidos.
- Envío de emails desde el formulario de contacto.
