import { ASSETS } from "../config";
import { useInView } from "../hooks/useInView";

export function About() {
  const [ref, seen] = useInView<HTMLElement>(0.3);

  return (
    <section
      id="about"
      ref={ref}
      className={`about${seen ? " seen" : ""}`}
    >
      <p className="section-kicker">ABOUT US</p>
      <img
        className="doodle left"
        src={`${ASSETS}/91591821e2ef0066.svg`}
        alt=""
      />
      <img
        className="doodle right"
        src={`${ASSETS}/b28672c34860985d.svg`}
        alt=""
      />
      <div className="about-text">
        <h2>Who We Are?</h2>
        <p>
          <span className="display-word">Yourcite</span>{" "}
          <strong>Studio</strong> is a local nail studio crafting 100%
          handmade press on nails. Built for effortless styling, every set is
          hand painted with Love, grade gel, giving you custom nail art in
          minutes without the salon hours or damage to your natural nails.
          Reusable, lightweight, and made to match your vibe whenever you
          switch it up.
        </p>
      </div>
    </section>
  );
}
