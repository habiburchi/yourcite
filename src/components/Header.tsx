import { ASSETS } from "../config";

const NAV_ITEMS = [
  ["home", "HOME"],
  ["new", "NEW"],
  ["about", "ABOUT US"],
  ["products", "PRODUCT"],
  ["guide", "GUIDE"],
  ["custom", "CUSTOM"],
  ["contact", "CONTACT"],
];

type Props = {
  menuOpen: boolean;
  cartCount: number;
  query: string;
  onToggleMenu: () => void;
  onNavigate: (id: string) => void;
  onQueryChange: (value: string) => void;
  onOpenGuide: () => void;
  onOpenCustomizer: () => void;
};

export function Header({
  menuOpen,
  cartCount,
  query,
  onToggleMenu,
  onNavigate,
  onQueryChange,
  onOpenGuide,
  onOpenCustomizer,
}: Props) {
  return (
    <header className="site-header">
      <button
        className="brand"
        onClick={() => onNavigate("home")}
        aria-label="Go home"
      >
        <img src={`${ASSETS}/6218c2261b0c0eba.svg`} alt="" />
        <span>YourCite</span>
      </button>
      <button
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={onToggleMenu}
      >
        <i />
        <i />
        <i />
      </button>
      <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
        {NAV_ITEMS.map(([id, label]) => (
          <button
            key={id}
            onClick={() => {
              if (id === "guide") onOpenGuide();
              else if (id === "custom") onOpenCustomizer();
              else onNavigate(id);
            }}
            aria-haspopup={id === "guide" || id === "custom" ? "dialog" : undefined}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="header-tools">
        <button className="cart" aria-label={`${cartCount} items in cart`}>
          <img src={`${ASSETS}/35c72c443dd4b073.svg`} alt="" />
          {cartCount > 0 && <span>{cartCount}</span>}
        </button>
        <label className="search">
          <span className="sr-only">Search products</span>
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onFocus={() => onNavigate("products")}
            placeholder="Search"
          />
        </label>
      </div>
    </header>
  );
}
