export type Review = {
  /** Nama pemberi review */
  name: string;
  /** Isi review (boleh pakai emoji) */
  text: string;
  /** Foto di public/assets (mis. "review-1.jpg") */
  image: string;
  /** Bintang 1-5 */
  rating: number;
};

// GANTI item 2-5 dengan review asli customer (taruh fotonya di public/assets).
export const reviews: Review[] = [
  {
    name: "Gisaa",
    text: "Lucuu ihh makasii yaaa 🫰🏻💗",
    image: "review-1.jpg",
    rating: 5,
  },
  {
    name: "prnnaanda",
    text: "Lucu cewe gw suka makasih yaa",
    image: "review-2.png",
    rating: 5,
  },
  {
    name: "ayurestu_",
    text: "Demi apaa lucuu banget sukaa",
    image: "review-3.png",
    rating: 5,
  },
];
