
import { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import mahHero from "./assets/mah-hero.png";
import cloudCollectionImage from "./assets/product3.jpg";
import yaldaCollectionImage from "./assets/product4.jpg";
import WomenPage from "./pages/WomenPage";
import HomePage from "./HomePage";
import MenPage from "./pages/MenPage";
import InfoPage from "./pages/InfoPage";

const collections = [
  {
    number: "01",
    name: { fa: "ماه", en: "Moon" },
    english: "MOON",
    description: {
      fa: "روایتی از نور، سکوت و رمز و راز",
      en: "A story of light, silence and mystery",
    },
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85",
    className: "moon",
  },
  {
    number: "02",
    name: { fa: "شب", en: "Night" },
    english: "NIGHT",
    description: {
      fa: "زیبایی در عمیق‌ترین سایه‌ها",
      en: "Beauty in the deepest shadows",
    },
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",
    className: "night",
  },
  {
    number: "03",
    name: { fa: "آسمان", en: "Sky" },
    english: "SKY",
    description: {
      fa: "برای روح‌های آزاد و بی‌انتها",
      en: "For free and endless souls",
    },
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85",
    className: "sky",
  },
  {
    number: "04",
    name: { fa: "ابر", en: "Cloud" },
    english: "CLOUD",
    description: {
      fa: "لطافت یک رؤیای آرام",
      en: "The softness of a quiet dream",
    },
    image: cloudCollectionImage,
    className: "cloud",
  },
  {
    number: "05",
    name: { fa: "شب یلدا", en: "Yalda Night" },
    english: "YALDA NIGHT",
    description: {
      fa: "گرمای یک شب به‌یادماندنی",
      en: "The warmth of an unforgettable night",
    },
    image: yaldaCollectionImage,
    className: "yalda",
  },
];

function App() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("mah-language") || "fa";
  });

  const isEnglish = language === "en";

  useEffect(() => {
    localStorage.setItem("mah-language", language);
  }, [language]);

  const t = {
    home: isEnglish ? "Home" : "خانه",
    products: isEnglish ? "Products" : "محصولات",
    collections: isEnglish ? "Collections" : "جهان‌های ماه",
    story: isEnglish ? "Our Story" : "داستان ما",
    contact: isEnglish ? "Contact" : "تماس با ما",
    necklaces: isEnglish ? "Necklaces" : "گردنبند",
    earrings: isEnglish ? "Earrings" : "گوشواره",
    bracelets: isEnglish ? "Bracelets" : "دستبند",
    rings: isEnglish ? "Rings" : "انگشتر",
bands: isEnglish ? "Bands" : "حلقه",
    naturalStones: isEnglish ? "Natural Stone Jewelry" : "زیورآلات سنگ طبیعی",
    allProducts: isEnglish ? "All Products" : "همه محصولات",
women: isEnglish ? "WOMEN" : "زنانه",
men: isEnglish ? "MEN" : "مردانه",

    natural: isEnglish ? "Natural Gemstones" : "سنگ‌های طبیعی",
    handmade: isEnglish ? "Handcrafted Jewelry" : "طراحی و ساخت دست‌ساز",
    gift: isEnglish ? "Gift Packaging" : "بسته‌بندی هدیه",
    shipping: isEnglish ? "Order Delivery" : "ارسال سفارش",
    introTitle: isEnglish ? "Nature's Beauty," : "زیبایی طبیعت،",
    introSubtitle: isEnglish ? "Crafted into Art." : "در قالب هنر.",
    selected: isEnglish ? "SELECTED PIECES" : "SELECTED PIECES — انتخاب ماه",
    selectedTitle: isEnglish ? "Pieces Worth Discovering." : "آثاری برای کشف کردن.",
    seeCollections: isEnglish ? "Explore Collections" : "دیدن کالکشن‌ها",
    productOne: isEnglish ? "Moon Pearl Ring" : "انگشتر مرواریدی ماه",
    productOneDesc: isEnglish ? "Delicate ring with a pearl" : "انگشتر ظریف با نگین مروارید",
    productTwo: isEnglish ? "Night Pearl Earrings" : "گوشواره مرواریدی شب",
    productTwoDesc: isEnglish ? "Pearl drop hoop earrings | Silver" : "گوشواره حلقه‌ای با آویز مروارید | نقره",
    buy: isEnglish ? "View & Shop" : "مشاهده و خرید",
    fiveWorlds: isEnglish ? "FIVE WORLDS — FIVE COLLECTIONS" : "FIVE WORLDS — پنج جهان",
    findWorld: isEnglish ? "Find Your Own World." : "جهان خودت را پیدا کن.",
    collectionNote: isEnglish
      ? "Every collection tells a different story."
      : "هر کالکشن، احساسی متفاوت.",
    collectionQuestion: isEnglish
      ? "Which world feels like yours?"
      : "کدام جهان به تو نزدیک‌تر است؟",
    curated: isEnglish ? "CURATED OBJECTS" : "CURATED OBJECTS — انتخاب ماه",
    featuredTitle: isEnglish
      ? ["Beauty", "Lives in", "The Details."]
      : ["زیبایی،", "در جزئیات", "پنهان است."],
    featuredDesc: isEnglish
      ? "Jewelry inspired by nature, created for those who see uniqueness differently."
      : "مجموعه‌ای از زیورآلات الهام‌گرفته از طبیعت؛ برای کسانی که به خاص بودن، جور دیگری نگاه می‌کنند.",
    watchWorks: isEnglish ? "Discover Our Pieces" : "تماشای آثار",
    footerPhrase: isEnglish
      ? "Four Seasons, Five Worlds, Endless Emotions."
      : "چهار فصل، پنج جهان، بی‌نهایت احساس.",
    search: isEnglish ? "Search" : "جستجو",
    account: isEnglish ? "Account" : "ورود و عضویت",
    cart: isEnglish ? "Shopping Bag" : "سبد خرید",
  };
 
  return (
    <main
      className={`site-shell ${isEnglish ? "english-mode" : "persian-mode"}`}
      dir={isEnglish ? "ltr" : "rtl"}
      lang={language}
    >
      <header className="site-header">
        <a className="brand" href="/">
          <span className="brand-symbol">
            ☾<span className="brand-star">✦</span>
          </span>
          <span className="brand-text">
            <span className="brand-name">MAH GALLERY</span>
            <span className="brand-english">
              {isEnglish ? "NATURAL & HANDMADE" : "ماه گالری"}
            </span>
          </span>
        </a>

        <nav className="main-nav">
          <a href="/">{t.home}</a>

          <div className="nav-dropdown">
            <a href="/#products" className="dropdown-trigger">
              {t.products} <span>⌄</span>
            </a>

            <div className="dropdown-menu gender-menu">
              <div className="gender-item">
                <a href="/women" className="gender-title">{t.women}</a>
                <div className="gender-submenu">
                  <a href="/women">{t.necklaces}</a>
                  <a href="/women">{t.earrings}</a>
                  <a href="/women">{t.bracelets}</a>
                  <a href="/women">{t.rings}</a>
                  <a href="/women">{t.bands}</a>
                  <a href="/women">{t.naturalStones}</a>
                </div>
              </div>

              <div className="gender-item">
                <a href="/men" className="gender-title">{t.men}</a>
                <div className="gender-submenu">
                  <a href="/men">{t.necklaces}</a>
                  <a href="/men">{t.bracelets}</a>
                  <a href="/men">{t.rings}</a>
                  <a href="/men">{t.bands}</a>
                  <a href="/men">{t.naturalStones}</a>
                </div>
              </div>

              <a href="/#products">{t.allProducts}</a>
            </div>
          </div>

          <a href="/#collections">{t.collections}</a>
          <a href="/#story">{t.story}</a>
          <a href="/#contact">{t.contact}</a>
        </nav>

        <div className="header-actions">
          <button className="header-icon" aria-label={t.search}>
            <span>⌕</span>
          </button>
          <a className="header-icon" href="#account" aria-label={t.account}>
            <span>♙</span>
          </a>
          <a className="header-icon cart-icon" href="#cart" aria-label={t.cart}>
            <span>♧</span>
            <span className="cart-count">{isEnglish ? "0" : "۰"}</span>
          </a>
          <button
            className="language-switch"
            onClick={() => setLanguage(isEnglish ? "fa" : "en")}
            aria-label={isEnglish ? "Switch to Persian" : "Switch to English"}
          >
            {isEnglish ? "FA" : "EN"}
          </button>
        </div>
      </header>

<Routes>
  <Route
    path="/"
    element={
      <HomePage
        isEnglish={isEnglish}
        t={t}
        collections={collections}
        language={language}
      />
    }
  />

  <Route
    path="/women"
    element={<WomenPage isEnglish={isEnglish} t={t} />}
  />

  <Route
    path="/men"
    element={<MenPage isEnglish={isEnglish} t={t} />}
  />

  <Route path="/about" element={<InfoPage type="about" isEnglish={isEnglish} />} />
  <Route path="/buy-guide" element={<InfoPage type="buy-guide" isEnglish={isEnglish} />} />
  <Route path="/contact" element={<InfoPage type="contact" isEnglish={isEnglish} />} />
  <Route path="/social" element={<InfoPage type="social" isEnglish={isEnglish} />} />
  <Route path="/authenticity" element={<InfoPage type="authenticity" isEnglish={isEnglish} />} />
  <Route path="/care-guide" element={<InfoPage type="care-guide" isEnglish={isEnglish} />} />
  <Route path="/faq" element={<InfoPage type="faq" isEnglish={isEnglish} />} />
</Routes>


<section className="newsletter-section">
  <div className="newsletter-content">
    <span className="newsletter-symbol">☾</span>
    <h2>
      {isEnglish ? "Stay Connected" : "همراه ماه گالری باشید"}
    </h2>
    <p>
      {isEnglish
        ? "Discover new collections, stories and special offers."
        : "از جدیدترین مجموعه‌ها، اخبار و پیشنهادهای ویژه باخبر شوید."}
    </p>

    <form
      className="newsletter-form"
      onSubmit={(e) => {
        e.preventDefault();
        alert(
          isEnglish
            ? "Newsletter connection will be available soon."
            : "ثبت‌نام خبرنامه به‌زودی فعال می‌شود."
        );
      }}
    >
      <input
        type="email"
        required
        placeholder={isEnglish ? "Your email address" : "آدرس ایمیل شما"}
      />
      <button type="submit">
        {isEnglish ? "Subscribe" : "عضویت"}
      </button>
    </form>
  </div>
</section>

<footer className="site-footer" id="contact">
  <div className="footer-brand">
    <span>☾</span>
    <h2>MAH GALLERY</h2>
    <p>{isEnglish ? "NATURAL & HANDMADE" : "ماه گالری"}</p>
  </div>

  <div className="footer-links">
    <div className="footer-column">
      <h3>{isEnglish ? "About Us" : "درباره ما"}</h3>
      <a href="/about">{isEnglish ? "About MAH Gallery" : "درباره ماه گالری"}</a>
      <a href="/authenticity">{isEnglish ? "Authenticity & Warranty" : "اصالت و ضمانت"}</a>
    </div>

    <div className="footer-column">
      <h3>{isEnglish ? "Customer Guide" : "راهنمای مشتریان"}</h3>
      <a href="/buy-guide">{isEnglish ? "Shopping Guide" : "راهنمای خرید"}</a>
      <a href="/care-guide">{isEnglish ? "Jewelry Care" : "راهنمای نگهداری"}</a>
      <a href="/faq">{isEnglish ? "FAQ" : "پرسش‌های متداول"}</a>
    </div>

    <div className="footer-column">
      <h3>{isEnglish ? "Contact" : "ارتباط با ما"}</h3>
      <a href="/contact">{isEnglish ? "Contact Us" : "تماس با ما"}</a>
    </div>

    <div className="footer-column">
      <h3>{isEnglish ? "Follow Us" : "شبکه‌های اجتماعی"}</h3>
      <a href="/social">{isEnglish ? "Social Media" : "شبکه‌های اجتماعی ما"}</a>
    </div>
  </div>

  <p className="footer-phrase">{t.footerPhrase}</p>
  <span className="footer-copy">© MAH GALLERY 2026</span>
</footer>

    </main>
  );
}

export default App;
