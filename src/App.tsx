import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

const A = "/assets";

type Product = {
  name: string;
  shape: string;
  finish: string;
  price: string;
  description: string;
  image?: string;
  custom?: boolean;
};

const products: Product[] = [
  {
    name: "Enchanted Forest Nails",
    shape: "Ballerina",
    finish: "Glossy",
    price: "Rp. 125.000",
    description: "A dreamy forest greens and whimsical purple details.",
    image: "1c8b43c3b755df49.png",
  },
  {
    name: "Ceramic Nails",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 160.000",
    description: "Artsy patterns inspired by timeless ceramic designs.",
    image: "91f80302bca80cb8.png",
  },
  {
    name: "Custom Nails",
    shape: "Made for you",
    finish: "",
    price: "Rp. 40.000 - 250.000",
    description: "Custom your own design",
    custom: true,
  },
  {
    name: "Dollie Pink Nails",
    shape: "Ballerina",
    finish: "Glossy",
    price: "Rp. 160.000",
    description: "Soft-toned characters with a touch of nostalgic charm.",
    image: "959ae0ae9938b176.png",
  },
  {
    name: "Apple Candy Nails",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 250.000",
    description: "Colorful little doodles made for your whimsical side.",
    image: "7ab367f07bdcc652.png",
  },
  {
    name: "Bubly Purple Nails",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 160.000",
    description: "Playful purple shades with little details that pop.",
    image: "bf94ef99937cc290.png",
  },
  {
    name: "Sylvanian Cake Nails",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 125.000",
    description: "Sweet little characters and playful details.",
    image: "c57db92a6c6d23fa.png",
  },
  {
    name: "Haikyu Nails",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 180.000",
    description: "A playful set for anime lovers.",
    image: "89be6667e116bfbb.png",
  },
  {
    name: "Ethereal Nails",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 160.000",
    description: "A little mystery, a lot of beauty in your nails.",
    image: "f6c33b6b9dd2f2ab.png",
  },
  {
    name: "christmast nails",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 180.000",
    description: "Let your nails sparkle like Christmas magic.",
    image: "8b3a29fe5e1555eb.png",
  },
  {
    name: "colorfull bear",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 125.000",
    description: "Sweet little characters and playful details.",
    image: "8a571c08a6808be9.png",
  },
  {
    name: "Garden Fairy Nails",
    shape: "Almond",
    finish: "Glossy",
    price: "Rp. 160.000",
    description: "A Beauty flower set for fairy deramy lovers.",
    image: "f8e289f92d81a739.png",
  },
  {
    name: "Demon Slayer nails",
    shape: "Ballerina",
    finish: "Glossy",
    price: "Rp. 125.000",
    description: "A playful set for anime lovers.",
    image: "fe2957305effae4b.png",
  },
];

const byName = (name: string) => products.find((p) => p.name === name)!;

const heroSlides = [
  "Ceramic Nails",
  "Enchanted Forest Nails",
  "Bubly Purple Nails",
].map(byName);
const newCollection = [
  "Enchanted Forest Nails",
  "Bubly Purple Nails",
  "Ceramic Nails",
  "Sylvanian Cake Nails",
  "Dollie Pink Nails",
  "Apple Candy Nails",
].map(byName);

const shapeFilters = ["Oval", "Almond", "Square", "Stiletto", "Ballerina"];
const variantFilters = [
  "Simple Art",
  "Medium Art",
  "Hard Art",
  "Super Hard Art",
  "Hard n Full Art",
  "Full Art",
  "Full Character Art",
  "Full Accecories",
];
const sizeFilters = ["Short", "Medium", "Long"];

const categories = [
  "y2k pop",
  "Gothic",
  "Clean/Minimalist",
  "Funky Retro",
  "Seasonal",
  "Colorful",
  "Glam/Luxury",
  "Cyberpunk",
  "Abstract",
  "Character",
  "Korean",
  "Japanese",
];

const orderSteps = [
  "Kirim desain lewat chat untuk konsultasi",
  "Setelah konsultasi desain dan fix desain akan dipandu untuk melakukan order",
  "Admin akan memberikan rincian varian apa saja yang perlu di Check Out untuk desain yang kamu inginkan",
  "Setelah CO bisa konfirmasi lagi ke chat agar admin bisa memeriksa bahwa orderan sudah benar dan masuk antrian proses pembuatan",
  "Proses pengerjaan 1-4 hari sesuai estimasi dan sesuai antrian yang sudah masuk",
  "Untuk lama pengiriman tergantung jauh tidaknya alamat tujuan",
];

const sizingSteps = [
  "Pastikan foto diambil dari atas lurus dan tidak miring",
  "Gunakan koin Rupiah Indonesia sebagai pembanding ukuran pada foto",
  "Koin harus terlihat bulat sempurna, bukan oval atau gepeng akibat sudut pengambilan yang kurang tepat",
  "Pastikan pencahayaan cukup agar bentuk kuku terlihat jelas",
  "Setelah checkout, harap kirim foto ukuran maksimal 24 jam Jika tidak ada konfirmasi dalam waktu tersebut, pesanan akan diproses menggunakan ukuran standar toko",
];

function NailIcon({ color }: { color: string }) {
  return (
    <svg className="nail-icon" viewBox="0 0 30 56" aria-hidden="true">
      <path
        d="M15 3C23 3 27 14 27 30c0 14-5 23-12 23S3 44 3 30C3 14 7 3 15 3Z"
        fill="none"
        stroke={color}
        strokeWidth="3.5"
      />
    </svg>
  );
}

function ProductCard({
  product,
  onAdd,
  onOpen,
  notch = true,
}: {
  product: Product;
  onAdd?: () => void;
  onOpen?: () => void;
  notch?: boolean;
}) {
  const variant = [product.shape, product.finish].filter(Boolean).join(" • ");
  return (
    <article
      className={`product-card${onOpen ? " clickable" : ""}`}
      onClick={onOpen}
      tabIndex={onOpen ? 0 : undefined}
      onKeyDown={
        onOpen
          ? (e) => {
              if (e.key === "Enter" && e.target === e.currentTarget) onOpen();
            }
          : undefined
      }
    >
      <div className="product-top">
        <div className={`product-visual${notch ? " has-notch" : ""}`}>
          {product.image ? (
            <img
              src={`${A}/${product.image}`}
              alt={product.name}
              loading="lazy"
            />
          ) : (
            <span>Custom Nails</span>
          )}
        </div>
      </div>
      <div className="product-info">
        <p className="variant">{variant}</p>
        <div className="product-title">
          <h3>{product.name}</h3>
          <strong>{product.price}</strong>
        </div>
        <p className="product-description">{product.description}</p>
        {onAdd && (
          <button
            className="add-button"
            onClick={(e) => {
              e.stopPropagation();
              onAdd();
            }}
          >
            Add+
          </button>
        )}
      </div>
    </article>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 40" width="24" height="40" aria-hidden="true">
      <path
        d={dir === "left" ? "M20 3 4 20l16 17" : "M4 3l16 17L4 37"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
const reviews = [
  {
    name: "Sarabil Nisa Az-zahra.",
    comment:
      "Warnanya persis seperti di foto, dan pasangnya gampang banget. Awet sampai dua minggu!",
    photo: "4407afd4d601c6a0.png",
  },
  {
    name: "Sarabil Nisa Az-zahra.",
    comment:
      "Detailnya rapi, ukurannya pas di semua jari. Banyak yang nanya belinya di mana.",
    photo: "bbf69a51fbb12266.png",
  },
  {
    name: "Sarabil Nisa Az-zahra.",
    comment:
      "Packing-nya cantik dan pengirimannya cepat. Pasti repeat order lagi.",
    photo: "bf0cb91f5142c1c8.png",
  },
];
const SHOPEE_URL = "https://id.shp.ee/RVX23fMd"; // ganti dengan link toko Shopee kamu
const IG_URL = "https://www.instagram.com/yourcitestudio?cnvx=NWpucGhpZXF3Z25q";

function ProductDetail({
  product,
  onBack,
}: {
  product: Product;
  onBack: () => void;
}) {
  const [shape, setShape] = useState<string | null>(
    shapeFilters.includes(product.shape) ? product.shape : null,
  );
  const [variants, setVariants] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const review = reviews[products.indexOf(product) % reviews.length];

  const toggle = (list: string[], set: (v: string[]) => void, item: string) =>
    set(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);

  return (
    <section className="detail" aria-label={product.name}>
      <img
        className="detail-doodle left"
        src={`${A}/91591821e2ef0066.svg`}
        alt=""
      />
      <img
        className="detail-doodle right"
        src={`${A}/b28672c34860985d.svg`}
        alt=""
      />

      <div className="detail-card">
        <ProductCard product={product} notch={false} />
      </div>

      <h2 className="detail-title">MAKE IT YOURS!</h2>
      <p className="detail-sub">
        Customize your perfect nails with your favorite style.
      </p>

      <div className="detail-body">
        <div className="detail-filters">
          <h3>Shape</h3>
          <div className="chips">
            {shapeFilters.map((item) => (
              <button
                key={item}
                className={shape === item ? "on" : ""}
                aria-pressed={shape === item}
                onClick={() => setShape(shape === item ? null : item)}
              >
                {item}
              </button>
            ))}
          </div>
          <h3>Variant</h3>
          <div className="chips">
            {variantFilters.map((item) => (
              <button
                key={item}
                className={variants.includes(item) ? "on" : ""}
                aria-pressed={variants.includes(item)}
                onClick={() => toggle(variants, setVariants, item)}
              >
                {item}
              </button>
            ))}
          </div>
          <h3>Size</h3>
          <div className="chips">
            {sizeFilters.map((item) => (
              <button
                key={item}
                className={sizes.includes(item) ? "on" : ""}
                aria-pressed={sizes.includes(item)}
                onClick={() => toggle(sizes, setSizes, item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="detail-review">
          <img
            className="review-photo"
            src={`${A}/${review.photo}`}
            alt={`Foto review dari ${review.name}`}
          />
          <div className="stars" aria-label="5 out of 5 stars">
            ★★★★★
          </div>
          <p className="review-name">{review.name}</p>
          <p className="review-comment">{review.comment}</p>
        </div>
      </div>

      <div className="detail-actions">
        <button className="back-button" onClick={onBack} aria-label="Back">
          <Chevron dir="left" />
        </button>
        <a
          className="action-button"
          href={SHOPEE_URL}
          target="_blank"
          rel="noreferrer"
        >
          SHOPEE CART
        </a>
        <a
          className="action-button"
          href={IG_URL}
          target="_blank"
          rel="noreferrer"
        >
          DM IG FOR CONSULTATION
        </a>
      </div>
    </section>
  );
}
function PhotoCatalog() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const set1 = [
    "4407afd4d601c6a0.png",
    "bbf69a51fbb12266.png",
    "bf0cb91f5142c1c8.png",
  ];
  const set2 = [
    "8f857123b67f03ca.png",
    "f06dff1a3c2d64b6.png",
    "1c710b27f2fefb2d.png",
  ];

  return (
    <section ref={ref} className={`catalog${seen ? " seen" : ""}`}>
      <div className="catalog-marquee" aria-label="Our photo catalog">
        <div>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i}>OUR PHOTO CATALOG</span>
          ))}
        </div>
      </div>

      <div className="catalog-board">
        <div className="catalog-row r1">
          {/* A: kiri atas, pudar + tagline */}
          <div className="tile t-a from-left align-end">
            <div className="strip faded">
              {set1.map((src) => (
                <img key={src} src={`${A}/${src}`} alt="" loading="lazy" />
              ))}
            </div>
            <p className="tile-text tagline">
              Little Details, Big Personality.
            </p>
          </div>

          {/* B: kanan atas, warna */}
          <div className="tile t-b from-right">
            <div className="strip">
              {set1.map((src) => (
                <img
                  key={src}
                  src={`${A}/${src}`}
                  alt="YourCite nail art"
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="catalog-row r2">
          {/* C: kiri bawah, warna */}
          <div className="tile t-c from-left align-end">
            <div className="strip">
              {set2.map((src) => (
                <img
                  key={src}
                  src={`${A}/${src}`}
                  alt="YourCite nail art"
                  loading="lazy"
                />
              ))}
            </div>
          </div>

          {/* D: kanan bawah, pudar + teks Go Grab */}
          <div className="tile t-d from-right">
            <div className="strip faded">
              {set2.map((src) => (
                <img key={src} src={`${A}/${src}`} alt="" loading="lazy" />
              ))}
            </div>
            <p className="tile-text grab">
              <span className="line1">
                <span className="go">Go</span> GRAB
              </span>
              <span className="line2">
                <span className="y">Y</span>OURS NAILS
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);
  const [shape, setShape] = useState<string | null>(null);
  const [variants, setVariants] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [scrollInfo, setScrollInfo] = useState({ start: 0, size: 100 });
  const rowRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const scrollBack = useRef(0);

  const openProduct = (product: Product) => {
    scrollBack.current = window.scrollY;
    setSelected(product);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const closeProduct = () => {
    setSelected(null);
    requestAnimationFrame(() =>
      window.scrollTo({
        top: scrollBack.current,
        behavior: "instant" as ScrollBehavior,
      }),
    );
  };
  const aboutRef = useRef<HTMLElement>(null);
  const [aboutSeen, setAboutSeen] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const collectionRef = useRef<HTMLElement>(null);
  const dragging = useRef(false);
  const [collectionSeen, setCollectionSeen] = useState(false);

  const scrollToPointer = (clientX: number) => {
    const row = rowRef.current;
    const track = trackRef.current;
    if (!row || !track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    row.scrollLeft = ratio * row.scrollWidth - row.clientWidth / 2;
  };

  const startDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (rowRef.current) rowRef.current.style.scrollSnapType = "none";
    scrollToPointer(e.clientX);
  };

  const moveDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragging.current) scrollToPointer(e.clientX);
  };

  const endDrag = () => {
    dragging.current = false;
    if (rowRef.current) rowRef.current.style.scrollSnapType = "";
  };
  const addToCart = () => setCartCount((count) => count + 1);

  const filteredProducts = useMemo(() => {
    const value = query.trim().toLowerCase();
    return value
      ? products.filter((product) => product.name.toLowerCase().includes(value))
      : products;
  }, [query]);

  const collection = useMemo(
    () =>
      shape ? newCollection.filter((p) => p.shape === shape) : newCollection,
    [shape],
  );

  const toggle = (list: string[], set: (v: string[]) => void, item: string) =>
    set(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);

  const updateScroll = () => {
    const el = rowRef.current;
    if (!el || el.scrollWidth <= 0) return;
    setScrollInfo({
      start: (el.scrollLeft / el.scrollWidth) * 100,
      size: Math.min(100, (el.clientWidth / el.scrollWidth) * 100),
    });
  };

  useEffect(() => {
    updateScroll();
    window.addEventListener("resize", updateScroll);
    return () => window.removeEventListener("resize", updateScroll);
  }, [collection]);

  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((s) => (s + 1) % heroSlides.length),
      6000,
    );
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const el = aboutRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAboutSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const el = collectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCollectionSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goSlide = (delta: number) =>
    setSlide((s) => (s + delta + heroSlides.length) % heroSlides.length);

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const tickerText = Array.from({ length: 8 }, (_, i) => (
    <span className="ticker-item" key={i}>
      <b>
        2026
        <br />
        HOT
      </b>
      <i>★</i>
      <b>
        GOT PRETTY
        <br />
        NAILS
      </b>
    </span>
  ));

  return (
    <>
      {selected && <ProductDetail product={selected} onBack={closeProduct} />}
      <main hidden={!!selected}>
        <header className="site-header">
          <button
            className="brand"
            onClick={() => navigate("home")}
            aria-label="Go home"
          >
            <img src={`${A}/6218c2261b0c0eba.svg`} alt="" />
            <span>YourCite</span>
          </button>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i />
            <i />
            <i />
          </button>
          <nav
            className={menuOpen ? "nav-open" : ""}
            aria-label="Main navigation"
          >
            {[
              ["home", "HOME"],
              ["new", "NEW"],
              ["about", "ABOUT US"],
              ["products", "PRODUCT"],
              ["contact", "CONTACT"],
            ].map(([id, label]) => (
              <button key={id} onClick={() => navigate(id)}>
                {label}
              </button>
            ))}
          </nav>
          <div className="header-tools">
            <button className="cart" aria-label={`${cartCount} items in cart`}>
              <img src={`${A}/35c72c443dd4b073.svg`} alt="" />
              {cartCount > 0 && <span>{cartCount}</span>}
            </button>
            <label className="search">
              <span className="sr-only">Search products</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onFocus={() => navigate("products")}
                placeholder="Search"
              />
            </label>
          </div>
        </header>

        <section id="home" className="hero">
          <div className="hero-copy reveal">
            <h1>Custom Press On Nails</h1>
            <p className="hero-sub">
              if you’ve been thinking about getting these,
              <br />
              here’s everything you need to know
              <br />
              before you make the move
            </p>
            <p className="eyebrow">@yourcitestudio</p>
            <button
              className="outline-button"
              onClick={() => navigate("products")}
            >
              Lihat Produk
            </button>
          </div>
          <div className="hero-art reveal">
            <div className="carousel">
              <button
                className="arrow"
                aria-label="Previous"
                onClick={() => goSlide(-1)}
              >
                <Chevron dir="left" />
              </button>
              <div className="carousel-card" key={slide}>
                <ProductCard
                  product={heroSlides[slide]}
                  onAdd={addToCart}
                  onOpen={() => openProduct(heroSlides[slide])}
                  notch={false}
                />
              </div>
              <button
                className="arrow"
                aria-label="Next"
                onClick={() => goSlide(1)}
              >
                <Chevron dir="right" />
              </button>
            </div>
            <div className="dots" role="tablist" aria-label="Featured products">
              {heroSlides.map((p, i) => (
                <button
                  key={p.name}
                  role="tab"
                  aria-selected={i === slide}
                  aria-label={p.name}
                  className={i === slide ? "active" : ""}
                  onClick={() => setSlide(i)}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          ref={aboutRef}
          className={`about${aboutSeen ? " seen" : ""}`}
        >
          <p className="section-kicker">ABOUT US</p>
          <img
            className="doodle left"
            src={`${A}/91591821e2ef0066.svg`}
            alt=""
          />
          <img
            className="doodle right"
            src={`${A}/b28672c34860985d.svg`}
            alt=""
          />
          <div className="about-text">
            <h2>Who We Are?</h2>
            <p>
              <span className="display-word">Yourcite</span>{" "}
              <strong>Studio</strong> is a local nail studio crafting 100%
              handmade press on nails. Built for effortless styling, every set
              is hand painted with Love, grade gel, giving you custom nail art
              in minutes without the salon hours or damage to your natural
              nails. Reusable, lightweight, and made to match your vibe whenever
              you switch it up.
            </p>
          </div>
        </section>

        <section
          id="new"
          ref={collectionRef}
          className={`collection section${collectionSeen ? " seen" : ""}`}
        >
          <div className="section-heading">
            <h2>
              <b>NEW</b> <em>Collection</em>
            </h2>
            <button
              className="shop-button"
              onClick={() => navigate("products")}
            >
              Shop Now
            </button>
          </div>
          <div className="collection-body">
            <aside className="filters" aria-label="Filter collection">
              <div className="filter-group">
                <h3>Shape</h3>
                <div className="chips">
                  {shapeFilters.map((item) => (
                    <button
                      key={item}
                      className={shape === item ? "on" : ""}
                      aria-pressed={shape === item}
                      onClick={() => setShape(shape === item ? null : item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <h3>Variant</h3>
                <div className="chips">
                  {variantFilters.map((item) => (
                    <button
                      key={item}
                      className={variants.includes(item) ? "on" : ""}
                      aria-pressed={variants.includes(item)}
                      onClick={() => toggle(variants, setVariants, item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <h3>Size</h3>
                <div className="chips">
                  {sizeFilters.map((item) => (
                    <button
                      key={item}
                      className={sizes.includes(item) ? "on" : ""}
                      aria-pressed={sizes.includes(item)}
                      onClick={() => toggle(sizes, setSizes, item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
            <div className="collection-cards">
              <div className="card-row" ref={rowRef} onScroll={updateScroll}>
                {collection.length ? (
                  collection.map((product) => (
                    <ProductCard
                      key={product.name}
                      product={product}
                      onAdd={addToCart}
                      onOpen={() => openProduct(product)}
                    />
                  ))
                ) : (
                  <p className="empty">
                    Belum ada produk untuk bentuk {shape}.
                  </p>
                )}
              </div>
              <div
                className="scroll-track"
                ref={trackRef}
                onPointerDown={startDrag}
                onPointerMove={moveDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <span
                  style={{
                    width: `${scrollInfo.size}%`,
                    marginLeft: `${scrollInfo.start}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="how-to" className="how-to">
          <div className="order-panel">
            <div className="ticker" aria-hidden="true">
              <div>{tickerText}</div>
            </div>
            <div className="order-content">
              <div className="order-title">
                <span>
                  How to{" "}
                  <img
                    className="nail-img"
                    src={`${A}/57625682620b7570.svg`}
                    alt=""
                  />
                </span>
                <strong>
                  <i>★</i> Order
                </strong>
              </div>
              <ol>
                {orderSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <img className="girl girl-top" src={`${A}/girl-bust.png`} alt="" />
          </div>

          <div className="sizing-panel">
            <div className="girl-clip">
              <img src={`${A}/girl-bust.png`} alt="" />
            </div>
            <div className="sizing-title">
              <h2>
                Sizing <i>★</i>
              </h2>
              <strong>guide</strong>
              <img
                className="sizing-nail"
                src={`${A}/65bfbe64df4e55dd.svg`}
                alt=""
              />
            </div>
            <div className="sizing-info">
              <div className="sizing-photos">
                <img
                  src={`${A}/sizing-1.png`}
                  alt="Nail sizing with coin, thumb"
                />
                <img
                  src={`${A}/sizing-2.png`}
                  alt="Nail sizing with coin, hand"
                />
              </div>
              <ol>
                {sizingSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="products" className="products section">
          <div className="section-heading">
            <h2>
              <b>PRODUCTS</b>
            </h2>
            <a
              className="shop-button"
              href={SHOPEE_URL}
              target="_blank"
              rel="noreferrer"
            >
              Shop Now
            </a>
          </div>
          {query && (
            <p className="results-label">
              {filteredProducts.length} result
              {filteredProducts.length === 1 ? "" : "s"} for “{query}”
            </p>
          )}
          <div className="products-scroll">
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.name}
                  product={product}
                  onAdd={addToCart}
                  onOpen={() => openProduct(product)}
                />
              ))}
            </div>
          </div>
        </section>

        <PhotoCatalog />

        <section className="category">
          <h2 className="category-title">CATEGORY</h2>
          <div className="pills">
            {categories.map((category) => (
              <button key={category}>{category}</button>
            ))}
          </div>
          <img
            className="girl girl-category"
            src={`${A}/girl-bust.png`}
            alt=""
          />
        </section>

        <footer id="contact">
          <div className="footer-brand">
            <img src={`${A}/e76fb565c93b0ece.svg`} alt="" />
            <span>YourCite</span>
          </div>
          <div className="contact">
            <h2>CONTACT</h2>
            <a href="https://instagram.com/yourcitestudio">
              <img src={`${A}/28b08d7564d5c4fd.svg`} alt="" /> @yourcitestudio
            </a>
            <a href="mailto:yourcitestudio@gmail.com">
              <img src={`${A}/74e4bc8abc614f84.svg`} alt="" />{" "}
              yourcitestudio@gmail.com
            </a>
            <a href="tel:+6289531832796">
              <img src={`${A}/417bb95d099421f9.svg`} alt="" /> +62 895-3183-2796
            </a>
            <a href="https://tiktok.com/@yourcitestudio">
              <img src={`${A}/f66a27bc19a2a1a6.svg`} alt="" /> @yourcitestudio
            </a>
          </div>
          <img
            className="qr"
            src={`${A}/d92f574b1e366093.png`}
            alt="QR code YourCite Studio"
          />
        </footer>
      </main>
    </>
  );
}

export default App;
