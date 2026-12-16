import { ASSETS } from "../config";
import { categories } from "../data/content";

export function Category() {
  return (
    <section className="category">
      <h2 className="category-title">CATEGORY</h2>
      <div className="pills">
        {categories.map((category) => (
          <button key={category}>{category}</button>
        ))}
      </div>
      <img
        className="girl girl-category"
        src={`${ASSETS}/girl-bust.png`}
        alt=""
      />
    </section>
  );
}
