import Hero from "../components/Hero";
import PromoBanner from "../components/PromoBanner";
import { categories } from "../data/categories";

// Ganti dengan "/assets/stepup-hero.png" setelah gambar hero diekspor dari Figma
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=85";

const totalProducts = Object.values(categories).reduce(
  (sum, c) => sum + c.products.length,
  0,
);

export default function HomePage() {
  return (
    <main>
      <Hero image={HERO_IMAGE} productCount={totalProducts} />
      <PromoBanner
        image={categories.kasual.products[0].image}
        discount={30}
        title="Upgrade gaya harianmu."
        description="Nikmati harga spesial untuk koleksi kasual pilihan. Desain timeless, material premium, dan nyaman dipakai sepanjang hari."
        ctaLabel="Lihat Promo"
        ctaPath="/kasual"
      />
    </main>
  );
}
