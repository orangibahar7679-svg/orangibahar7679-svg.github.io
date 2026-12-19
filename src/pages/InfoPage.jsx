import React from "react";

const pageContent = {
  about: {
    fa: "درباره ماه گالری", en: "About MAH Gallery",
    descriptionFa: "ماه گالری؛ دنیایی از زیبایی، ظرافت و طراحی الهام‌گرفته از طبیعت و جهان پیرامون.",
    descriptionEn: "MAH Gallery is a world of beauty, elegance and designs inspired by nature and the universe.",
    pointsFa: ["طراحی با الهام از طبیعت", "توجه به جزئیات و ظرافت", "انتخاب‌هایی برای سبک شخصی شما"],
    pointsEn: ["Nature-inspired designs", "A thoughtful eye for detail", "Pieces that reflect your personal style"],
  },
  "buy-guide": {
    fa: "راهنمای خرید", en: "Shopping Guide",
    descriptionFa: "برای انتخابی آگاهانه، جزئیات هر محصول و تصاویر آن را بررسی کنید. این نسخه نمایشی برای معرفی تجربه خرید ماه گالری طراحی شده است.",
    descriptionEn: "Explore product details and imagery to find a piece that feels right. This presentation site previews the MAH Gallery shopping experience.",
    pointsFa: ["کالکشن مورد علاقه‌تان را انتخاب کنید", "تصاویر و مشخصات محصول را ببینید", "برای ثبت سفارش با ماه گالری در ارتباط باشید"],
    pointsEn: ["Choose your favorite collection", "Review product photos and details", "Contact MAH Gallery to discuss an order"],
  },
  contact: {
    fa: "تماس با ما", en: "Contact Us",
    descriptionFa: "برای دریافت اطلاعات بیشتر درباره محصولات و کالکشن‌ها، از طریق راه‌های ارتباطی ماه گالری با ما در تماس باشید.",
    descriptionEn: "For more information about our pieces and collections, get in touch with MAH Gallery.",
    pointsFa: ["پاسخ‌گویی به پرسش‌های شما", "راهنمای انتخاب محصول", "همراهی در مسیر ثبت سفارش"],
    pointsEn: ["Answers to your questions", "Help choosing a piece", "Support with your order enquiry"],
  },
  social: {
    fa: "شبکه‌های اجتماعی", en: "Social Media",
    descriptionFa: "برای دیدن تازه‌ترین طراحی‌ها، معرفی کالکشن‌ها و الهام‌های ماه گالری همراه ما باشید.",
    descriptionEn: "Follow along for new designs, collection stories and inspiration from MAH Gallery.",
    pointsFa: ["معرفی تازه‌ترین آثار", "پشت صحنه طراحی و ساخت", "ایده‌هایی برای استایل و هدیه"],
    pointsEn: ["New arrivals and featured pieces", "Behind the scenes", "Styling and gifting inspiration"],
  },
  authenticity: {
    fa: "اصالت و ضمانت", en: "Authenticity & Warranty",
    descriptionFa: "ماه گالری در معرفی هر اثر، بر شفافیت اطلاعات و توجه به کیفیت ساخت تأکید دارد. جزئیات ضمانت هر محصول هنگام ارائه نهایی اعلام می‌شود.",
    descriptionEn: "MAH Gallery values clear product information and thoughtful craftsmanship. Specific warranty details will be provided with each final product listing.",
    pointsFa: ["ارائه توضیحات روشن درباره محصول", "توجه به کیفیت ساخت و پرداخت", "اعلام شرایط هر محصول پیش از خرید"],
    pointsEn: ["Clear product descriptions", "Careful attention to craftsmanship", "Product terms shared before purchase"],
  },
  "care-guide": {
    fa: "راهنمای نگهداری", en: "Jewelry Care Guide",
    descriptionFa: "با چند عادت ساده می‌توانید زیبایی و درخشش زیورآلات خود را برای مدت طولانی‌تری حفظ کنید.",
    descriptionEn: "A few simple habits can help preserve the beauty and shine of your jewelry for longer.",
    pointsFa: ["زیورآلات را از عطر، اسپری و مواد شوینده دور نگه دارید.", "هنگام حمام، ورزش و شنا آن‌ها را خارج کنید.", "پس از استفاده با دستمال نرم و خشک تمیز کنید.", "هر قطعه را جداگانه و در جعبه یا کیسه پارچه‌ای نگهداری کنید."],
    pointsEn: ["Keep jewelry away from perfume, sprays and cleaning products.", "Remove pieces before showering, swimming or exercising.", "Gently wipe with a soft, dry cloth after wearing.", "Store each piece separately in a box or soft pouch."],
  },
  faq: {
    fa: "پرسش‌های متداول", en: "Frequently Asked Questions",
    descriptionFa: "پاسخ چند پرسش رایج درباره محصولات و تجربه خرید از ماه گالری.",
    descriptionEn: "A few helpful answers about MAH Gallery pieces and the shopping experience.",
    pointsFa: ["آیا محصولات دست‌ساز هستند؟ طراحی‌های ماه گالری با تمرکز بر ظرافت و جزئیات ارائه می‌شوند.", "چطور از زیورآلات نگهداری کنم؟ راهنمای نگهداری همین صفحه را مطالعه کنید.", "چطور درباره سفارش سؤال بپرسم؟ از صفحه تماس با ما با گالری در ارتباط باشید."],
    pointsEn: ["Are the pieces handmade? MAH Gallery designs focus on detail and thoughtful craftsmanship.", "How should I care for my jewelry? Please see our care guide.", "How can I ask about an order? Reach out through our Contact page."],
  },
};

export default function InfoPage({ type, isEnglish }) {
  const page = pageContent[type];
  if (!page) return <div className="info-page">Page not found</div>;
  const points = isEnglish ? page.pointsEn : page.pointsFa;
  return (
    <main className="info-page" dir={isEnglish ? "ltr" : "rtl"}>
      <div className="info-page-content">
        <span className="section-kicker">MAH GALLERY · THE DETAILS</span>
        <span className="info-symbol">☾</span>
        <h1>{isEnglish ? page.en : page.fa}</h1>
        <p className="info-description">{isEnglish ? page.descriptionEn : page.descriptionFa}</p>
        <div className="info-points">
          {points.map((point, index) => (
            <div className="info-point" key={index}><span>{String(index + 1).padStart(2, "0")}</span><p>{point}</p></div>
          ))}
        </div>
        <a className="info-back-link" href="/#collections">{isEnglish ? "Explore collections" : "مشاهده کالکشن‌ها"} <span>↗</span></a>
      </div>
    </main>
  );
}
