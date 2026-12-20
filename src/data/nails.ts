// Data fitur Custom Kuku.
// Aset kuku: public/assets/nails/<shape>-<finger>.webp (transparan, 1 file per jari).
// Urutan jari kiri -> kanan di aset: jempol, telunjuk, tengah, manis, kelingking.

export type Finger = "thumb" | "index" | "middle" | "ring" | "pinky";
export type FinishId = "glossy" | "matte" | "glitter" | "chrome";
export type PatternId =
  | "none"
  | "gingham"
  | "stripes"
  | "diagonal"
  | "dots"
  | "checker";
export type CharmId = "heart" | "star" | "bow" | "flower" | "pearl" | "sparkle";

// Coretan: koordinat 0..1 terhadap kotak kuku, ukuran kuas = pecahan lebar kuku.
// Dengan begitu coretan tetap pas walau bentuk kuku diganti.
export type Stroke = {
  id: string;
  color: string;
  size: number;
  erase: boolean;
  pts: [number, number][];
};

// Charm: x,y = titik tengah (0..1 terhadap kotak kuku), size = pecahan lebar kuku.
export type Charm = { id: string; type: CharmId; x: number; y: number; size: number };

export type NailShape = {
  id: string;
  name: string;
  w: number; // lebar area gabungan 5 kuku (px sumber)
  h: number;
  nails: {
    finger: Finger;
    left: number; // posisi & ukuran dalam persen terhadap area gabungan
    top: number;
    width: number;
    height: number;
  }[];
};

export type NailStyle = {
  color: string;
  finish: FinishId;
  french: boolean;
  pattern: PatternId;
  patternColor: string;
};

export const FINGER_LABEL: Record<Finger, string> = {
  thumb: "Jempol",
  index: "Telunjuk",
  middle: "Tengah",
  ring: "Manis",
  pinky: "Kelingking",
};

export const NAIL_SHAPES: NailShape[] = [
  {
    "id": "almond",
    "name": "Almond",
    "w": 1130,
    "h": 424,
    "nails": [
      {
        "finger": "thumb",
        "left": 0.0,
        "top": 0.0,
        "width": 19.381,
        "height": 100.0
      },
      {
        "finger": "index",
        "left": 24.336,
        "top": 5.189,
        "width": 16.991,
        "height": 94.811
      },
      {
        "finger": "middle",
        "left": 46.283,
        "top": 10.849,
        "width": 16.106,
        "height": 89.151
      },
      {
        "finger": "ring",
        "left": 67.257,
        "top": 17.689,
        "width": 14.69,
        "height": 82.311
      },
      {
        "finger": "pinky",
        "left": 86.814,
        "top": 25.0,
        "width": 13.186,
        "height": 75.0
      }
    ]
  },
  {
    "id": "ballerina",
    "name": "Ballerina",
    "w": 954,
    "h": 360,
    "nails": [
      {
        "finger": "thumb",
        "left": 0.0,
        "top": 0.0,
        "width": 19.078,
        "height": 100.0
      },
      {
        "finger": "index",
        "left": 24.633,
        "top": 5.833,
        "width": 16.876,
        "height": 94.167
      },
      {
        "finger": "middle",
        "left": 47.065,
        "top": 11.389,
        "width": 15.199,
        "height": 88.611
      },
      {
        "finger": "ring",
        "left": 67.82,
        "top": 17.5,
        "width": 14.046,
        "height": 82.5
      },
      {
        "finger": "pinky",
        "left": 87.421,
        "top": 25.0,
        "width": 12.579,
        "height": 75.0
      }
    ]
  },
  {
    "id": "oval",
    "name": "Oval",
    "w": 1186,
    "h": 422,
    "nails": [
      {
        "finger": "thumb",
        "left": 0.0,
        "top": 0.0,
        "width": 20.405,
        "height": 100.0
      },
      {
        "finger": "index",
        "left": 24.199,
        "top": 6.872,
        "width": 18.128,
        "height": 93.128
      },
      {
        "finger": "middle",
        "left": 46.121,
        "top": 10.664,
        "width": 16.863,
        "height": 89.336
      },
      {
        "finger": "ring",
        "left": 66.779,
        "top": 16.588,
        "width": 15.767,
        "height": 83.412
      },
      {
        "finger": "pinky",
        "left": 86.341,
        "top": 23.934,
        "width": 13.659,
        "height": 76.066
      }
    ]
  },
  {
    "id": "square",
    "name": "Square",
    "w": 1126,
    "h": 362,
    "nails": [
      {
        "finger": "thumb",
        "left": 0.0,
        "top": 0.0,
        "width": 21.137,
        "height": 100.0
      },
      {
        "finger": "index",
        "left": 24.778,
        "top": 6.63,
        "width": 18.561,
        "height": 93.37
      },
      {
        "finger": "middle",
        "left": 46.98,
        "top": 10.221,
        "width": 16.696,
        "height": 89.779
      },
      {
        "finger": "ring",
        "left": 67.318,
        "top": 16.022,
        "width": 15.275,
        "height": 83.978
      },
      {
        "finger": "pinky",
        "left": 86.323,
        "top": 23.757,
        "width": 13.677,
        "height": 76.243
      }
    ]
  },
  {
    "id": "stiletto",
    "name": "Stiletto",
    "w": 1086,
    "h": 468,
    "nails": [
      {
        "finger": "thumb",
        "left": 0.0,
        "top": 0.0,
        "width": 18.692,
        "height": 100.0
      },
      {
        "finger": "index",
        "left": 23.849,
        "top": 3.846,
        "width": 16.943,
        "height": 96.154
      },
      {
        "finger": "middle",
        "left": 45.948,
        "top": 7.692,
        "width": 15.838,
        "height": 92.308
      },
      {
        "finger": "ring",
        "left": 66.943,
        "top": 11.538,
        "width": 14.825,
        "height": 88.462
      },
      {
        "finger": "pinky",
        "left": 86.832,
        "top": 17.521,
        "width": 13.168,
        "height": 82.479
      }
    ]
  }
];

// TODO: ganti dengan daftar warna asli toko (nama, hex, tersedia atau tidak).
export const NAIL_COLORS = [
  { name: "Milky White", hex: "#f6efe9", available: true },
  { name: "Baby Pink", hex: "#ffc4de", available: true },
  { name: "Hot Pink", hex: "#ff5fa8", available: true },
  { name: "Berry", hex: "#840046", available: true },
  { name: "Red", hex: "#d6213a", available: true },
  { name: "Peach", hex: "#ffb89a", available: true },
  { name: "Mint", hex: "#b9e6cd", available: true },
  { name: "Sky Blue", hex: "#a8d4ff", available: true },
  { name: "Periwinkle", hex: "#4d59a7", available: true },
  { name: "Lilac", hex: "#cdb4f0", available: true },
  { name: "Nude", hex: "#e3b9a0", available: true },
  { name: "Black", hex: "#1c1a1d", available: true },
];

// TODO: sesuaikan finish yang benar-benar ditawarkan.
export const NAIL_FINISHES: { id: FinishId; name: string }[] = [
  { id: "glossy", name: "Glossy" },
  { id: "matte", name: "Matte" },
  { id: "glitter", name: "Glitter" },
  { id: "chrome", name: "Chrome" },
];

export const NAIL_PATTERNS: { id: PatternId; name: string }[] = [
  { id: "none", name: "Tanpa" },
  { id: "gingham", name: "Gingham" },
  { id: "stripes", name: "Garis" },
  { id: "diagonal", name: "Diagonal" },
  { id: "dots", name: "Polkadot" },
  { id: "checker", name: "Kotak" },
];

// TODO: ganti dengan gambar charm sendiri kalau sudah ada (lihat CHARM_SYMBOLS di komponen).
export const NAIL_CHARMS: { id: CharmId; name: string }[] = [
  { id: "heart", name: "Hati" },
  { id: "star", name: "Bintang" },
  { id: "bow", name: "Pita" },
  { id: "flower", name: "Bunga" },
  { id: "pearl", name: "Mutiara" },
  { id: "sparkle", name: "Kilau" },
];

export const DEFAULT_STYLE: NailStyle = {
  color: NAIL_COLORS[1].hex,
  finish: "glossy",
  french: false,
  pattern: "none",
  patternColor: "#ffffff",
};
