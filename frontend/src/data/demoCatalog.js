export const DEMO_CATEGORIES = [
  { id: 'demo-costumes', name: 'Costumes', slug: 'costumes', image_url: '/templates/avg 2.jpg' },
  { id: 'demo-weapons', name: 'Weapons', slug: 'weapons', image_url: '/templates/Batman.jpg' },
  { id: 'demo-accessories', name: 'Accessories', slug: 'accessories', image_url: '/templates/Iron Man.jpg' },
  { id: 'demo-helmets', name: 'Helmets & Masks', slug: 'helmets-masks', image_url: '/templates/deadpool.jpg' },
  { id: 'demo-collectibles', name: 'Collectibles & Toys', slug: 'collectibles', image_url: '/templates/Batman.jpg' },
  { id: 'demo-magic', name: 'Magic Items', slug: 'magic-items', image_url: '/templates/Iron Man.jpg' },
];

const catalog = [
  ['Spider-inspired Nano Battle Suit', 'spider-nano-battle-suit', 'costumes', 1299.99, 15, 12, 'Advanced battle suit with enhanced agility and an integrated multi-spectral HUD.', 'SH-SPDR-NANO', '/templates/avg 2.jpg'],
  ['Iron-inspired Mark-85 Armor Suit', 'iron-mark-85-armor', 'costumes', 4999.99, 10, 3, 'A sleek high-tech armor suit with a glowing arc-reactor design.', 'SH-IRON-M85', '/templates/Iron Man.jpg'],
  ['Thunder Hero Storm-Hammer', 'thunder-hero-storm-hammer', 'weapons', 899.99, 20, 5, 'A legendary storm hammer replica forged for worthy collectors.', 'SH-THNDR-HMR', '/templates/Batman.jpg'],
  ['Star Shield of Liberty', 'star-shield-liberty', 'weapons', 450, 5, 8, 'A bold star shield replica inspired by a timeless hero.', 'SH-LIBTY-SHLD', '/templates/Batman.jpg'],
  ['Bat-inspired Dark Knight Armor', 'bat-dark-knight-armor', 'costumes', 2499, 0, 6, 'A tactical dark suit with a sculpted armored finish.', 'SH-BAT-DK88', '/templates/Batman.jpg'],
  ['Golden Wizard Staff of Light', 'golden-wizard-staff', 'magic-items', 349.99, 25, 15, 'A collectible staff replica inspired by ancient cosmic magic.', 'SH-WIZD-STF', '/templates/Iron Man.jpg'],
  ['Cosmic Emerald Power Ring', 'cosmic-emerald-ring', 'accessories', 150, 10, 20, 'A polished green power ring for your display collection.', 'SH-GLNT-RNG', '/templates/Iron Man.jpg'],
  ['Cosmic Gauntlet Replica', 'cosmic-gauntlet-replica', 'accessories', 799, 30, 2, 'A gold-finished gauntlet replica with colorful cosmic stones.', 'SH-COSM-GNT', '/templates/deadpool.jpg'],
  ['Cybernetic Arc Reactor Replica', 'arc-reactor-replica', 'collectibles', 99.99, 0, 50, 'A compact illuminated reactor display piece.', 'SH-ARC-REAC', '/templates/Iron Man.jpg'],
  ['Mystic Amulet of Time', 'mystic-amulet-agamotto', 'magic-items', 299.99, 15, 8, 'A detailed mystical amulet replica on a bronze-tone chain.', 'SH-AMLT-TIME', '/templates/deadpool.jpg'],
  ['Cyberpunk Stealth Hero Helmet', 'stealth-hero-helmet', 'helmets-masks', 189.99, 12, 4, 'A futuristic display helmet with a sleek tinted visor.', 'SH-STLTH-HLM', '/templates/Batman.jpg'],
  ['Crimson Levitation Cloak', 'levitation-crimson-cloak', 'costumes', 199.99, 5, 14, 'A dramatic crimson hero cloak with a high collar.', 'SH-CRIM-CLOK', '/templates/deadpool.jpg'],
];

export const DEMO_PRODUCTS = catalog.map(([name, slug, categorySlug, price, discount, stock, description, SKU, image_url], index) => {
  const category = DEMO_CATEGORIES.find((item) => item.slug === categorySlug);
  return {
    id: 9001 + index,
    name,
    slug,
    category: category.id,
    category_slug: category.slug,
    category_name: category.name,
    price,
    final_price: (price * (1 - discount / 100)).toFixed(2),
    discount,
    stock,
    description,
    SKU,
    rating: 5,
    image_url,
    gallery: [{ id: `demo-gallery-${index}`, image_url }],
    reviews: [],
  };
});

export function filterDemoProducts({ search = '', category = '', min_price = '', max_price = '', rating = '', ordering = '' } = {}) {
  const query = String(search).trim().toLowerCase();
  const minimum = Number(min_price) || 0;
  const maximum = Number(max_price) || Infinity;
  const result = DEMO_PRODUCTS.filter((product) =>
    (!query || `${product.name} ${product.category_name} ${product.description}`.toLowerCase().includes(query)) &&
    (!category || product.category_slug === category) &&
    Number(product.final_price) >= minimum && Number(product.final_price) <= maximum &&
    (!rating || product.rating >= Number(rating))
  );

  if (ordering === 'price_asc') result.sort((a, b) => a.final_price - b.final_price);
  if (ordering === 'price_desc') result.sort((a, b) => b.final_price - a.final_price);
  if (ordering === 'rating') result.sort((a, b) => b.rating - a.rating);
  return result;
}
