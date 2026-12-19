
import { useState } from "react";

export default function WomenPage({ isEnglish, t }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: t.allProducts },
    { id: "necklaces", label: t.necklaces },
    { id: "earrings", label: t.earrings },
    { id: "bracelets", label: t.bracelets },
    { id: "rings", label: t.rings },
    { id: "bands", label: t.bands },
    { id: "natural", label: t.naturalStones },
  ];

  return (
    <main className="category-page" dir={isEnglish ? "ltr" : "rtl"}>
      <p className="section-kicker">MAH GALLERY</p>
      <h1>{t.women}</h1>
      <p>{isEnglish ? "Discover our women's collection." : "جهان زیورآلات زنانه ماه را کشف کن."}</p>

      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category.id}
            className={activeCategory === category.id ? "active" : ""}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="empty-products">
        {isEnglish ? "Our pieces are coming soon." : "محصولات این بخش به‌زودی اینجا قرار می‌گیرند."}
      </div>
    </main>
  );
}
