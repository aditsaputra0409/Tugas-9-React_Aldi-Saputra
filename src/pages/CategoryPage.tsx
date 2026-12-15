import { useOutletContext, useParams } from "react-router";
import CategoryHeader from "../components/CategoryHeader";
import ProductGrid from "../components/ProductGrid";
import NotFoundPage from "./NotFoundPage";
import { categories } from "../data/categories";
import type { StoreOutletContext } from "../layouts/StoreLayout";
import type { CategoryKey } from "../types";

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const { onBuy } = useOutletContext<StoreOutletContext>();

  if (!category || !(category in categories)) return <NotFoundPage />;

  const data = categories[category as CategoryKey];

  return (
    <main className="bg-[#f3f3f1]">
      <CategoryHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <ProductGrid products={data.products} onBuy={onBuy} />
    </main>
  );
}
