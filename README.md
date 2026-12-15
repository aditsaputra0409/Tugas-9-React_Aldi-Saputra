# STEPUP – Sneaker & Shoes Store

Website toko sepatu dibuat dengan **React + TypeScript (Vite)** dan Tailwind CSS, mengikuti desain Figma.

## Menjalankan

```bash
npm install
npm run dev
```

## Struktur

```
src/
├── components/   Navbar, Hero, PromoBanner, ProductCard, ProductGrid,
│                 CategoryHeader, PurchaseModal, Footer, ArrowIcon, ScrollToTop
├── layouts/      StoreLayout
├── pages/        HomePage, CategoryPage, NotFoundPage
├── data/         categories, navItems
└── types/        interface Product, Category, NavItem
```

Semua komponen menerima props bertipe (`interface`), mis. `ProductCard`, `Navbar`, `Footer`, `Hero`, `PromoBanner`.
