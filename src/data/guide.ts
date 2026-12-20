export type GuideStep = {
  title: string;
  desc: string;
  /** Nama file ilustrasi di public/assets/guide/ (mis. "apply-1.png"). Kosong = kotak berry polos. */
  image?: string;
};

export const applySteps: GuideStep[] = [
  {
    title: "Push Cuticles",
    desc: "Gently push cuticles back with wooden stick",
    image: "apply-1.png",
  },
  {
    title: "Buff Nails",
    desc: "Lightly buff nails bed for smooth adherence",
    image: "apply-2.png",
  },
  {
    title: "Clean Nails",
    desc: "Clean nail surface with alcohol prep pad",
    image: "apply-3.png",
  },
  {
    title: "Pick Stickers",
    desc: "Select proper sticker size & stick on nail",
    image: "apply-4.png",
  },
  {
    title: "Or select & drop",
    desc: "Apply glue to the back of the nail",
    image: "apply-5.png",
  },
  {
    title: "Press Nails",
    desc: "Align press-on & press firmly for 15-30s",
    image: "apply-6.png",
  },
];

export const removeSteps: GuideStep[] = [
  {
    title: "Soak in warm water",
    desc: "Soak fingers in warm water for 2 minutes to loosen adhesive",
    image: "remove-1.png",
  },
  {
    title: "Remove from edge",
    desc: "Gently nudge & pry press-on nail from the side edge with wooden stick",
    image: "remove-2.png",
  },
];
