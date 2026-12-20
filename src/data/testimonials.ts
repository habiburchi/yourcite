export type Testimonial = {
  /** Nama file video di public/videos (mis. "testi-1.mp4") */
  video: string;
  /** Opsional: gambar sampul di public/assets. Kalau kosong, frame pertama video dipakai. */
  poster?: string;
  /** Nama pemberi review (untuk aksesibilitas) */
  name: string;
};

export const testimonials: Testimonial[] = [
  { video: "testi-1.mp4", name: "Sarabil" },
  { video: "testi-2.mp4", name: "Nisa" },
  { video: "testi-3.mp4", name: "Azzahra" },
  { video: "testi-4.mp4", name: "Customer YourCite" },
  { video: "testi-5.mp4", name: "Customer YourCite" },
  { video: "testi-6.mp4", name: "Customer YourCite" },
];
