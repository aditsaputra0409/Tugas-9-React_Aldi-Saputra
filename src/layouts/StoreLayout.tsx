import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PurchaseModal from "../components/PurchaseModal";
import ScrollToTop from "../components/ScrollToTop";
import { navItems } from "../data/navItems";
import type { Product } from "../types";

export interface StoreOutletContext {
  onBuy: (product: Product) => void;
}

export default function StoreLayout() {
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, []);

  const context: StoreOutletContext = { onBuy: setSelected };

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#111]">
      <ScrollToTop />
      <Navbar items={navItems} />
      <Outlet context={context} />
      <Footer
        studentName="Aldi Saputra"
        nim="2501020140"
        major="Teknik Informatika"
      />
      {selected && (
        <PurchaseModal product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
