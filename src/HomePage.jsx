
import mahHero from "./assets/mah-hero.png";

export default function HomePage({ isEnglish, t, collections, language }) {
  return (
    <>
      <section className="hero-banner" id="home">
        <img
          src={mahHero}
          alt={
            isEnglish
              ? "Handmade natural gemstone jewelry by Mah Gallery"
              : "زیورآلات دست‌ساز ماه گالری با سنگ‌های طبیعی"
          }
        />
      </section>

      <section className="services-strip">
        <div className="service-item">
          <span>✧</span>
          <p>{t.natural}</p>
        </div>
        <div className="service-item">
          <span>✦</span>
          <p>{t.handmade}</p>
        </div>
        <div className="service-item">
          <span>♡</span>
          <p>{t.gift}</p>
        </div>
        <div className="service-item">
          <span>☾</span>
          <p>{t.shipping}</p>
        </div>
      </section>

      <section className="intro-section" id="story">
        <p className="section-kicker">MAH GALLERY</p>
        <h2>
          {t.introTitle}
          <br />
          <span>{t.introSubtitle}</span>
        </h2>
        <span className="intro-star">✳</span>
      </section>


      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="section-kicker">{t.selected}</p>
            <h2>{t.selectedTitle}</h2>
          </div>
          <a className="text-link" href="#collections">
            {t.seeCollections} <span>←</span>
          </a>
        </div>

        <div className="products-grid">
          <a className="product-card" href="#collections">
            <div className="product-image product-image-one">
              <span className="product-number">01</span>
            </div>
            <div className="product-info">
              <h3>{t.productOne}</h3>
              <p>{t.productOneDesc}</p>
              <div className="product-bottom">
                <span className="product-price">
                  {isEnglish ? "2,850,000 Toman" : "۲,۸۵۰,۰۰۰ تومان"}
                </span>
                <span className="product-buy">{t.buy} ←</span>
              </div>
            </div>
          </a>

          <a className="product-card" href="#collections">
            <div className="product-image product-image-two">
              <span className="product-number">02</span>
            </div>
            <div className="product-info">
              <h3>{t.productTwo}</h3>
              <p>{t.productTwoDesc}</p>
              <div className="product-bottom">
                <span className="product-price">
                  {isEnglish ? "3,200,000 Toman" : "۳,۲۰۰,۰۰۰ تومان"}
                </span>
                <span className="product-buy">{t.buy} ←</span>
              </div>
            </div>
          </a>
        </div>
      </section>


      <section className="collections-section" id="collections">
        <div className="section-heading">
          <div>
            <p className="section-kicker">{t.fiveWorlds}</p>
            <h2>{t.findWorld}</h2>
          </div>
          <p className="heading-note">
            {t.collectionNote}
            <br />
            {t.collectionQuestion}
          </p>
        </div>

        <div className="collections-grid">
          {collections.map((item) => (
            <a
              className={`collection-card ${item.className}`}
              href="#featured"
              key={item.number}
              style={{ backgroundImage: `url("${item.image}")` }}
            >
              <span className="collection-number">{item.number}</span>
              <div className="collection-info">
                <span className="collection-english">{item.english}</span>
                <h3>{item.name[language]}</h3>
                <p>{item.description[language]}</p>
              </div>
              <span className="collection-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>


      <section className="featured-section" id="featured">
        <div className="featured-copy">
          <p className="section-kicker">{t.curated}</p>
          <h2>
            {t.featuredTitle.map((line, index) => (
              <span key={index}>
                {line}
                {index !== 2 && <br />}
              </span>
            ))}
          </h2>
          <p>{t.featuredDesc}</p>
          <a className="text-link" href="#collections">
            {t.watchWorks} <span>←</span>
          </a>
        </div>

        <div className="featured-image">
          <span className="featured-label">THE ART OF DETAILS / 001</span>
        </div>
      </section>


    </>
  );
}
