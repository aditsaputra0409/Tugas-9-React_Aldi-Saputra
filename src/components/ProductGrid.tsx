import ProductCard from "./ProductCard";
import type { Product } from "../types";

interface ProductGridProps {
  products: Product[];
  onBuy: (product: Product) => void;
}

export default function ProductGrid({ products, onBuy }: ProductGridProps) {
  return (
    <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-7 flex items-center justify-between">
          <p className="text-sm font-bold">Koleksi pilihan</p>
          <p className="text-xs font-semibold text-black/40">
            {products.length} PRODUK
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard
              key={product.name}
              product={product}
              index={index}
              onBuy={onBuy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
