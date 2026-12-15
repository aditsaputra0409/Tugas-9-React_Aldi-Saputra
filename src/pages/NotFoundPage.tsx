import { Link } from "react-router";
import ArrowIcon from "../components/ArrowIcon";

export default function NotFoundPage() {
  return (
    <main className="grid min-h-[60vh] place-items-center bg-[#f3f3f1] px-5 text-center">
      <div>
        <p className="text-xs font-bold tracking-[0.22em] text-black/40">
          404 / HALAMAN TIDAK DITEMUKAN
        </p>
        <h1 className="mt-4 text-5xl font-black tracking-[-0.06em]">Salah langkah?</h1>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-6 bg-black px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#333]"
        >
          Kembali ke Beranda
          <ArrowIcon />
        </Link>
      </div>
    </main>
  );
}
