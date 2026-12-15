import { Link } from "react-router";
import ArrowIcon from "./ArrowIcon";

interface PromoBannerProps {
  image: string;
  discount: number;
  title: string;
  description: string;
  ctaLabel: string;
  ctaPath: string;
}

export default function PromoBanner({
  image,
  discount,
  title,
  description,
  ctaLabel,
  ctaPath,
}: PromoBannerProps) {
  return (
    <section className="bg-[#f7f7f5] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] overflow-hidden bg-[#111] text-white lg:grid-cols-2">
        <div className="relative min-h-[380px] overflow-hidden lg:min-h-[560px]">
          <img
            src={image}
            alt="Promosi sneaker kasual STEPUP"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <span className="absolute left-6 top-6 bg-white px-4 py-2 text-xs font-black tracking-[0.16em] text-black">
            LIMITED OFFER
          </span>
        </div>
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-16">
          <p className="text-xs font-bold tracking-[0.22em] text-white/45">
            PROMO MINGGU INI
          </p>
          <p className="mt-7 text-7xl font-black tracking-[-0.08em] sm:text-8xl">
            {discount}
            <span className="text-white/35">%</span>
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-[-0.045em] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
            {description}
          </p>
          <Link
            to={ctaPath}
            className="group mt-9 inline-flex w-fit items-center gap-8 border border-white/30 px-6 py-4 text-sm font-bold transition-colors hover:bg-white hover:text-black"
          >
            {ctaLabel}
            <span className="transition-transform group-hover:translate-x-1">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
