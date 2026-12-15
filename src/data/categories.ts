import type { Category, CategoryKey } from "../types";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

export const categories: Record<CategoryKey, Category> = {
  olahraga: {
    eyebrow: "PERFORMANCE SERIES",
    title: "Sepatu Olahraga",
    intro:
      "Didesain untuk bergerak lebih jauh, lebih cepat, dan tetap nyaman di setiap sesi.",
    products: [
      {
        name: "Velocity Runner X",
        price: "Rp 1.249.000",
        description:
          "Running shoes ringan dengan bantalan responsif untuk lari harian.",
        image: img("photo-1542291026-7eec264c27ff"),
        tag: "Running",
      },
      {
        name: "Aero Knit Pro",
        price: "Rp 1.399.000",
        description:
          "Upper breathable dan grip stabil untuk latihan intensitas tinggi.",
        image: img("photo-1608231387042-66d1773070a5"),
        tag: "Training",
      },
      {
        name: "Court Motion 02",
        price: "Rp 1.179.000",
        description:
          "Dukungan lateral optimal untuk gerakan cepat di berbagai lapangan.",
        image: img("photo-1539185441755-769473a23570"),
        tag: "Court",
      },
    ],
  },
  kasual: {
    eyebrow: "EVERYDAY ESSENTIALS",
    title: "Sepatu Kasual",
    intro:
      "Siluet timeless untuk melengkapi gaya harianmu, dari pagi hingga malam.",
    products: [
      {
        name: "Retro Court '89",
        price: "Rp 989.000",
        description:
          "Sneaker bernuansa retro dengan material premium yang mudah dipadukan.",
        image: img("photo-1549298916-b41d501d3772"),
        tag: "Lifestyle",
      },
      {
        name: "Mono Street Low",
        price: "Rp 849.000",
        description:
          "Desain low-top minimalis untuk gaya kota yang bersih dan modern.",
        image: img("photo-1525966222134-fcfa99b8ae77"),
        tag: "Daily",
      },
      {
        name: "Canvas Form",
        price: "Rp 729.000",
        description:
          "Konstruksi kanvas kokoh dengan insole empuk untuk aktivitas harian.",
        image: img("photo-1491553895911-0055eca6402d"),
        tag: "Classic",
      },
    ],
  },
  safety: {
    eyebrow: "WORKWEAR COLLECTION",
    title: "Sepatu Safety",
    intro:
      "Perlindungan terpercaya dengan desain modern untuk hari kerja yang menantang.",
    products: [
      {
        name: "ForgeGuard S3",
        price: "Rp 1.459.000",
        description:
          "Toe cap komposit, sol anti-slip, dan upper tahan air untuk proteksi penuh.",
        image: img("photo-1638247025967-b4e38f787b76"),
        tag: "Heavy Duty",
      },
      {
        name: "Ironfield Mid",
        price: "Rp 1.289.000",
        description:
          "Boot kerja berpotongan mid dengan perlindungan pergelangan ekstra.",
        image: img("photo-1542838132-92c53300491e"),
        tag: "Industrial",
      },
      {
        name: "Shiftwork Lite",
        price: "Rp 1.099.000",
        description:
          "Sepatu kerja ringan dan fleksibel dengan outsole anti minyak.",
        image: img("photo-1520639888713-7851133b1ed0"),
        tag: "Lightweight",
      },
    ],
  },
};
