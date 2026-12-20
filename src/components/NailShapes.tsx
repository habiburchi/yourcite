import { ASSETS } from "../config";
import { useInView } from "../hooks/useInView";

// File gambar ada di public/assets/shapes/ (sudah memuat label S, M, XL dan nama bentuk)
const shapes = [
  { name: "Almond", file: "Almond.png" },
  { name: "Oval", file: "Oval.png" },
  { name: "Stiletto", file: "Stilleto.png" },
  { name: "Square", file: "Square.png" },
  { name: "Ballerina", file: "Ballerina.png" },
];

export function NailShapes() {
  const [ref, seen] = useInView<HTMLElement>(0.2);

  return (
    <section
      ref={ref}
      id="nail-shapes"
      className={`nail-shapes section${seen ? " seen" : ""}`}
    >
      <h2 className="shapes-title">
        <span className="shapes-nail">Nail</span>{" "}
        <span className="shapes-word">Shapes</span>
      </h2>

      <div className="shapes-row">
        {shapes.map((shape) => (
          <figure className="shape-item" key={shape.name}>
            <img
              src={`${ASSETS}/shapes/${shape.file}`}
              alt={`Bentuk kuku ${shape.name}, ukuran S, M, dan XL`}
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
