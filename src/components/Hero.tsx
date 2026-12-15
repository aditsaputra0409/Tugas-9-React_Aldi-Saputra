import { Link } from "react-router";
import ArrowIcon from "./ArrowIcon";

interface HeroProps {
  image: string;
  productCount: number;
}

export default function Hero({ image, productCount }: HeroProps) {
  return (
    <section className="bg-[#e8e8e6]">
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-[1600px] lg:grid-cols-[0.88fr_1.12fr]">
        <div className="relative z-10 flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-12 lg:py-20 xl:pl-20">
          <div className="mb-8 flex items-center gap-3 text-[11px] font-bold tracking-[0.23em]">
            <span className="h-px w-8 bg-black" />
            NEW SEASON / 2026
          </div>
          <h1 className="max-w-3xl text-[clamp(3.3rem,7vw,7.5rem)] font-black leading-[0.84] tracking-[-0.075em]">
            Temukan Sepatu Terbaik
            <span className="block text-black/30">untuk Setiap Langkahmu.</span>
          </h1>
          <p className="mt-8 max-w-lg text-base leading-7 text-black/55 sm:text-lg">
            Koleksi pilihan dengan desain terkini, kenyamanan terbaik, dan
            kualitas yang siap menemani setiap perjalananmu.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              to="/olahraga"
              className="group inline-flex items-center gap-8 bg-black px-7 py-4 text-sm font-bold text-white transition-all hover:bg-[#333]"
            >
              Jelajahi Koleksi
              <span className="transition-transform group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </Link>
            <span className="text-xs font-semibold text-black/40">
              {String(productCount).padStart(2, "0")} produk terkurasi
            </span>
          </div>
        </div>
        <div className="relative min-h-[480px] overflow-hidden lg:min-h-0">
          <img
            src={image}
            alt="Sneaker hitam putih STEPUP melayang di atas podium"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
          <div className="absolute bottom-7 left-7 border-l-2 border-white pl-4 text-white sm:bottom-10 sm:left-10">
            <p className="text-xs font-bold tracking-[0.18em]">FEATURED DROP</p>
            <p className="mt-1 text-sm text-white/75">Monochrome Series 01</p>
          </div>
        </div>
      </div>
    </section>
  );
}
