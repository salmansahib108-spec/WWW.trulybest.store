/* =========================================================
   TrulyBest — Product Catalogue (demo data)
   ========================================================= */

window.TB_PRODUCTS = [
  // -------- BEST SELLERS --------
  {
    id: 'p001',
    title: 'Luxury Red Rose Bouquet',
    cat: 'Flowers',
    tab: 'best',
    price: 4499,
    oldPrice: 5499,
    rating: 4.9,
    reviews: 246,
    badge: 'bestseller',
    badgeText: 'Best Seller',
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=80',
    desc: 'Twenty-four premium long-stemmed roses, hand-tied with eucalyptus and presented in our signature burgundy wrap.'
  },
  {
    id: 'p002',
    title: 'Chocolate Truffle Celebration Cake',
    cat: 'Cakes',
    tab: 'best',
    price: 3299,
    oldPrice: 3999,
    rating: 4.8,
    reviews: 412,
    badge: 'bestseller',
    badgeText: 'Best Seller',
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    desc: 'A rich Belgian chocolate truffle cake with layered ganache, finished with hand-piped rosettes and gold leaf.'
  },
  {
    id: 'p003',
    title: 'Premium Couple Gift Box',
    cat: 'Gifts',
    tab: 'best',
    price: 6999,
    oldPrice: 8999,
    rating: 4.9,
    reviews: 178,
    badge: 'sale',
    badgeText: '-22%',
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
    desc: 'A curated box for two — handmade chocolates, scented candle, two ceramic mugs, and a personalised photo card.'
  },
  {
    id: 'p004',
    title: 'Handmade Crochet Rose Bouquet',
    cat: 'Crochet',
    tab: 'best',
    price: 5499,
    oldPrice: 6499,
    rating: 5.0,
    reviews: 92,
    badge: 'bestseller',
    badgeText: 'Best Seller',
    sameDay: false,
    img: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=900&q=80',
    desc: 'A bouquet of twelve crocheted roses that lasts forever — handcrafted by Pakistani artisans using premium yarn.'
  },

  // -------- TRENDING --------
  {
    id: 'p005',
    title: 'White Lily Elegance Basket',
    cat: 'Flowers',
    tab: 'trending',
    price: 5299,
    oldPrice: null,
    rating: 4.8,
    reviews: 134,
    badge: null,
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=900&q=80',
    desc: 'A serene basket of fresh white lilies, hand-arranged with ivory ribbon and presented in a wicker basket.'
  },
  {
    id: 'p006',
    title: 'Red Velvet Anniversary Cake',
    cat: 'Cakes',
    tab: 'trending',
    price: 3799,
    oldPrice: 4499,
    rating: 4.9,
    reviews: 287,
    badge: 'sale',
    badgeText: '-15%',
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1606914469633-bb1d83b35e4e?auto=format&fit=crop&w=900&q=80',
    desc: 'Classic red velvet with cream cheese frosting, finished with a heart of fresh roses and gold detailing.'
  },
  {
    id: 'p007',
    title: 'Personalised Luxury Mug Set',
    cat: 'Gifts',
    tab: 'trending',
    price: 2499,
    oldPrice: 3299,
    rating: 4.7,
    reviews: 218,
    badge: 'sale',
    badgeText: '-24%',
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1572119865084-43c285814d63?auto=format&fit=crop&w=900&q=80',
    desc: 'Two premium ceramic mugs, custom-engraved with names or a special message — packaged in a luxury gift box.'
  },
  {
    id: 'p008',
    title: 'Crochet Teddy Love Gift',
    cat: 'Crochet',
    tab: 'trending',
    price: 3999,
    oldPrice: null,
    rating: 4.9,
    reviews: 156,
    badge: 'new',
    badgeText: 'New',
    sameDay: false,
    img: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=900&q=80',
    desc: 'A handmade crochet teddy with embroidered heart — perfect for newborns, anniversaries, or just because.'
  },

  // -------- NEW ARRIVALS --------
  {
    id: 'p009',
    title: 'Birthday Surprise Box',
    cat: 'Gifts',
    tab: 'new',
    price: 4999,
    oldPrice: null,
    rating: 4.9,
    reviews: 64,
    badge: 'new',
    badgeText: 'New',
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1513267048331-5611cad62e41?auto=format&fit=crop&w=900&q=80',
    desc: 'A signature birthday box with cake, balloons, chocolates, candles and a personalised greeting card.'
  },
  {
    id: 'p010',
    title: 'Premium Balloon Bouquet',
    cat: 'Gifts',
    tab: 'new',
    price: 1999,
    oldPrice: 2499,
    rating: 4.7,
    reviews: 98,
    badge: 'new',
    badgeText: 'New',
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
    desc: 'Helium balloons in luxe rose-gold, burgundy and ivory — a celebration in a bouquet.'
  },
  {
    id: 'p011',
    title: 'Romantic Rose Hamper',
    cat: 'Gifts',
    tab: 'new',
    price: 7999,
    oldPrice: 9499,
    rating: 5.0,
    reviews: 41,
    badge: 'sale',
    badgeText: '-16%',
    sameDay: true,
    img: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80',
    desc: 'Twelve red roses, dark chocolate truffles, scented candle and a hand-written love note.'
  },
  {
    id: 'p012',
    title: 'Couple Memory Frame',
    cat: 'Gifts',
    tab: 'new',
    price: 3499,
    oldPrice: null,
    rating: 4.8,
    reviews: 78,
    badge: 'new',
    badgeText: 'New',
    sameDay: false,
    img: 'https://images.unsplash.com/photo-1606293459382-8e1ee9bfdce4?auto=format&fit=crop&w=900&q=80',
    desc: 'A premium engraved photo frame for your favourite memory — choose your photo and engraving at checkout.'
  }
];

// Single product for product detail page (default fallback)
window.TB_PRODUCT_DETAIL = {
  id: 'p001',
  title: 'Luxury Red Rose Bouquet',
  cat: 'Flowers · Bouquets',
  price: 4499,
  oldPrice: 5499,
  saving: 18,
  rating: 4.9,
  reviews: 246,
  desc: 'Twenty-four premium long-stemmed roses, hand-tied with fresh eucalyptus and presented in our signature burgundy wrap. Each rose is individually conditioned and hydrated to ensure maximum freshness on arrival. A timeless gift for the moments that matter most.',
  images: [
    'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1200&q=80'
  ],
  sizes: ['12 Roses', '24 Roses', '36 Roses', '50 Roses'],
  defaultSize: '24 Roses'
};
