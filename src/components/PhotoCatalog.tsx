import { ASSETS } from "../config";
import { useInView } from "../hooks/useInView";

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

export function PhotoCatalog() {
  const [ref, seen] = useInView<HTMLElement>(0.15);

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
                <img key={src} src={`${ASSETS}/${src}`} alt="" loading="lazy" />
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
                  src={`${ASSETS}/${src}`}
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
                  src={`${ASSETS}/${src}`}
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
                <img key={src} src={`${ASSETS}/${src}`} alt="" loading="lazy" />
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
