interface FooterProps {
  studentName: string;
  nim: string;
  major: string;
}

export default function Footer({ studentName, nim, major }: FooterProps) {
  return (
    <footer className="bg-[#111] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center bg-white text-[11px] font-black italic text-black">
                SU
              </span>
              <span className="text-xl font-black tracking-[-0.06em]">STEPUP</span>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/55">
              Sepatu terkurasi untuk setiap langkah, gaya, dan ambisimu.
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-white/35">
              INFORMASI MAHASISWA
            </p>
            <p className="text-sm font-semibold">{studentName}</p>
            <p className="mt-2 text-sm text-white/55">NIM {nim}</p>
            <p className="mt-2 text-sm text-white/55">{major}</p>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-white/35">
              PROJECT
            </p>
            <p className="text-sm font-semibold">React + TypeScript (TSX)</p>
            <p className="mt-2 text-sm text-white/55">E-commerce Website</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 STEPUP – Sneaker &amp; Shoes Store.</p>
          <p>Move better. Look sharper.</p>
        </div>
      </div>
    </footer>
  );
}
