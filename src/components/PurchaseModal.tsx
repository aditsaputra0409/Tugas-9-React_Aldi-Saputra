import ArrowIcon from "./ArrowIcon";
import type { Product } from "../types";

interface PurchaseModalProps {
  product: Product;
  onClose: () => void;
}

export default function PurchaseModal({ product, onClose }: PurchaseModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Konfirmasi pembelian"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white p-7 shadow-2xl sm:p-9">
        <div className="mb-7 flex items-start justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-black text-white">
            <ArrowIcon />
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-2xl leading-none text-black/40 transition-colors hover:text-black"
            aria-label="Tutup"
          >
            ×
          </button>
        </div>
        <p className="text-xs font-bold tracking-[0.2em] text-black/40">SIAP DIBELI</p>
        <h2 className="mt-3 text-3xl font-black tracking-[-0.05em]">{product.name}</h2>
        <p className="mt-2 font-bold">{product.price}</p>
        <p className="mt-5 text-sm leading-6 text-black/55">
          Produk telah dipilih. Pada versi project ini, proses checkout
          disimulasikan dan siap dikembangkan ke sistem pembayaran.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-7 w-full bg-black py-4 text-sm font-bold text-white transition-colors hover:bg-[#333]"
        >
          Lanjut Belanja
        </button>
      </div>
    </div>
  );
}
