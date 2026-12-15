import ArrowIcon from "./ArrowIcon";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  index: number;
  onBuy: (product: Product) => void;
}

export default function ProductCard({ product, index, onBuy }: ProductCardProps) {
  return (
    <article className="group overflow-hidden bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,0.09)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e9e7]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em]">
          {product.tag}
        </span>
        <span className="absolute right-4 top-4 text-xs font-bold text-black/35">
          0{index + 1}
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-xl font-bold tracking-[-0.035em]">{product.name}</h2>
          <p className="shrink-0 text-sm font-bold">{product.price}</p>
        </div>
        <p className="mt-3 min-h-12 text-sm leading-6 text-black/50">
          {product.description}
        </p>
        <button
          type="button"
          onClick={() => onBuy(product)}
          className="mt-6 flex w-full items-center justify-between border border-black px-5 py-3.5 text-sm font-bold transition-colors hover:bg-black hover:text-white"
        >
          Beli Sekarang
          <ArrowIcon />
        </button>
      </div>
    </article>
  );
}
