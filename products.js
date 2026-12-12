// Shared product catalog. Both the homepage cards and the product page read from here.
//
// available: false  → pre-launch state ("בקרוב"). The product is browsable but
//   NOT purchasable: no quick-add on cards, the PDP swaps "הוסף לסל" for the
//   notify-me form, existing localStorage carts are emptied of it, and checkout
//   refuses it. Schema.org availability becomes PreOrder.
//   Flip a product to `available: true` when its stock actually arrives —
//   this flag is the single source of truth, nothing else needs editing.
//
// Optional PDP fields (product.js renders each one only when it is set):
//   specs   → short facts shown as one line under the name, next to where the
//             price sits, e.g. ['בד 240 גרם', 'נתפר בפורטוגל'].
//   madeIn  → country of manufacture; also answers the "איפה זה מיוצר?" FAQ.
//   model   → { height: 182, weight: 74, size: 'L', image: 1 } — the model's
//             stats, shown as a badge on images[image] (the worn photo).
//             Leave unset until the real numbers are known.
//   imageAlts → a description per entry of `images`, same order (e.g. for a
//             close-up of the print: 'BLOOM — קלוז-אפ של ההדפס'). Close-ups and
//             more angles are added by appending to `images` + `imageAlts`.
const PRODUCTS = {
  'bloom': {
    id: 'bloom',
    available: false,
    name: 'BLOOM',
    tag: 'Hero Drop',
    price: 169,
    description: 'הפריט שהשיק את הקו — חולצת oversized עם הדפס BLOOM בלעדי. גזרה drop shoulder נדיבה, בד 240 גרם, הדפסה ישירה לבד.',
    specs: ['בד 240 גרם', 'נתפר בפורטוגל'],
    madeIn: 'פורטוגל',
    images: ['assets/images/products/bloom.jpg', 'assets/images/products/bloom-look.jpg'],
    imageAlts: ['BLOOM — הגב, צילום שטוח', 'BLOOM — על דוגמן'],
    ogImage: 'og-bloom.png',
    colors: [
      { name: 'שחור', hex: '#000', border: 'rgba(255,255,255,0.4)' },
    ],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
      { label: 'XXL' },
    ],
    defaultSize: 'L',
    details: [
      '100% כותנה מסורקת ring-spun, 240 גרם/מ"ר',
      'הדפסה ישירה לבד (DTG) באיכות גבוהה',
      'גזרת drop shoulder oversized',
      'כביסה הפוכה ב-30°C',
      'מוצר ההשקה של המותג',
    ],
  },
  'sakur': {
    id: 'sakur',
    available: false,
    name: 'Sakur',
    tag: 'New Drop',
    price: 150,
    description: 'הדפס בלעדי בהשראת עץ הסאקורה. עיצוב נקי בחזית ועיצוב מלא בגב. בד רך עם הדפס דיגיטלי באיכות גבוהה.',
    specs: ['בד 240 גרם', 'נתפר בפורטוגל'],
    madeIn: 'פורטוגל',
    images: ['assets/images/products/sakur.jpg', 'assets/images/products/sakur-look.jpg'],
    imageAlts: ['Sakur — הגב, צילום שטוח', 'Sakur — על דוגמן'],
    ogImage: 'og-sakur.png',
    colors: [
      { name: 'שחור', hex: '#000', border: 'rgba(255,255,255,0.4)' },
    ],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
      { label: 'XXL', soldOut: true },
    ],
    defaultSize: 'M',
    details: [
      '100% כותנה, 240 גרם/מ"ר',
      'הדפס דיגיטלי איכותי',
      'גזרה drop shoulder',
      'כביסה הפוכה ב-30°C',
    ],
  },
  'paris': {
    id: 'paris',
    available: false,
    name: 'Paris',
    tag: 'New Drop',
    price: 169,
    description: 'הדפס "Paris in Nature" — מגדל אייפל עטוף בוורדים לבנים. עיצוב נקי בחזית ויצירה מלאה בגב, על חולצת oversized שחורה בבד כבד עם הדפס דיגיטלי באיכות גבוהה.',
    images: ['assets/images/products/paris.jpg', 'assets/images/products/paris-look.jpg'],
    ogImage: 'og-paris.png',
    colors: [
      { name: 'שחור', hex: '#000', border: 'rgba(255,255,255,0.4)' },
    ],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
      { label: 'XXL', soldOut: true },
    ],
    defaultSize: 'L',
    details: [
      '100% כותנה מסורקת ring-spun, 240 גרם/מ"ר',
      'הדפס דיגיטלי איכותי',
      'גזרת drop shoulder oversized',
      'כביסה הפוכה ב-30°C',
      'מסדרת Midnight in Paris',
    ],
  },
  'lotus': {
    id: 'lotus',
    available: false,
    name: 'Lotus',
    tag: 'New Drop',
    price: 159,
    description: 'הדפס "Lotus — Inner Peace" עם פרח לוטוס ורוד מינימליסטי. עיצוב שקט ונקי על חולצת oversized שחורה, לאוהבי הסטייל המאופק.',
    images: ['assets/images/products/lotus.jpg', 'assets/images/products/lotus-look.jpg'],
    ogImage: 'og-lotus.png',
    colors: [
      { name: 'שחור', hex: '#000', border: 'rgba(255,255,255,0.4)' },
    ],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
      { label: 'XXL' },
    ],
    defaultSize: 'M',
    details: [
      '100% כותנה, 240 גרם/מ"ר',
      'הדפס דיגיטלי איכותי',
      'גזרה drop shoulder',
      'כביסה הפוכה ב-30°C',
    ],
  },
  'eucalyptus': {
    id: 'eucalyptus',
    available: false,
    name: 'Eucalyptus',
    tag: 'New Drop',
    price: 165,
    description: 'הדפס "Eucalyptus — Harmony with Nature" עם פנדה על עץ אקליפטוס וכיתוב אנכי דרמטי. עיצוב עשיר ומלא נוכחות על חולצת oversized שחורה.',
    images: ['assets/images/products/eucalyptus.jpg', 'assets/images/products/eucalyptus-look.jpg'],
    ogImage: 'og-eucalyptus.png',
    colors: [
      { name: 'שחור', hex: '#000', border: 'rgba(255,255,255,0.4)' },
    ],
    sizes: [
      { label: 'S', soldOut: true },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
      { label: 'XXL' },
    ],
    defaultSize: 'L',
    details: [
      '100% כותנה מסורקת ring-spun, 240 גרם/מ"ר',
      'הדפס דיגיטלי איכותי',
      'גזרת drop shoulder oversized',
      'כביסה הפוכה ב-30°C',
      'מסדרת Natural World',
    ],
  },
  'flamingo': {
    id: 'flamingo',
    available: false,
    name: 'Flamingo',
    tag: 'New Drop',
    price: 169,
    description: 'הדפס "Flamingo — Grace in Nature" עם פלמינגו והיביסקוס בגוונים חמים. עיצוב טרופי עשיר על חולצת oversized שחורה בבד כבד.',
    images: ['assets/images/products/flamingo.jpg', 'assets/images/products/flamingo-look.jpg'],
    ogImage: 'og-flamingo.png',
    colors: [
      { name: 'שחור', hex: '#000', border: 'rgba(255,255,255,0.4)' },
    ],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
      { label: 'XXL' },
    ],
    defaultSize: 'L',
    details: [
      '100% כותנה מסורקת ring-spun, 240 גרם/מ"ר',
      'הדפס דיגיטלי איכותי',
      'גזרת drop shoulder oversized',
      'כביסה הפוכה ב-30°C',
      'מסדרת Natural World',
    ],
  },
};

window.PRODUCTS = PRODUCTS;

// No retail price is confirmed yet. While this is false, prices are hidden
// everywhere they are shown to a visitor — grid cards, the PDP, "אולי תאהבו
// גם", and the Schema.org offer (a wrong price in structured data is worse
// than no price: Google penalises price mismatches). The `price` values above
// are kept only as placeholders for when pricing is set.
// Flip to true once real prices are in — nothing else needs editing.
window.OBSIZE_SHOW_PRICES = false;
