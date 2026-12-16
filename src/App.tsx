import { useRef, useState } from "react";
import { About } from "./components/About";
import { Category } from "./components/Category";
import { Collection } from "./components/Collection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowTo } from "./components/HowTo";
import { PhotoCatalog } from "./components/PhotoCatalog";
import { ProductDetail } from "./components/ProductDetail";
import { Products } from "./components/Products";
import type { Product } from "./types";
import { scrollToSection } from "./utils";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const scrollBack = useRef(0);

  const addToCart = () => setCartCount((count) => count + 1);

  const navigate = (id: string) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  // Buka halaman detail: ingat posisi scroll, lalu lompat ke atas
  const openProduct = (product: Product) => {
    scrollBack.current = window.scrollY;
    setSelected(product);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  // Tutup detail: kembalikan ke posisi scroll sebelumnya
  const closeProduct = () => {
    setSelected(null);
    requestAnimationFrame(() =>
      window.scrollTo({
        top: scrollBack.current,
        behavior: "instant" as ScrollBehavior,
      }),
    );
  };

  return (
    <>
      {selected && <ProductDetail product={selected} onBack={closeProduct} />}
      <main hidden={!!selected}>
        <Header
          menuOpen={menuOpen}
          cartCount={cartCount}
          query={query}
          onToggleMenu={() => setMenuOpen((open) => !open)}
          onNavigate={navigate}
          onQueryChange={setQuery}
        />
        <Hero onAdd={addToCart} onOpen={openProduct} onNavigate={navigate} />
        <About />
        <Collection
          onAdd={addToCart}
          onOpen={openProduct}
          onNavigate={navigate}
        />
        <HowTo />
        <Products query={query} onAdd={addToCart} onOpen={openProduct} />
        <PhotoCatalog />
        <Category />
        <Footer />
      </main>
    </>
  );
}

export default App;
