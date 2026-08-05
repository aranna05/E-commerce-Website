/**
 * Mock product catalog — 20 products across 5 categories.
 * modelUrl: swap to real .glb path when product assets are ready.
 */

const KHRONOS = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models';

export const products = [
  // ── Electronics ────────────────────────────────────────────────────
  {
    id: 'p001',
    name: 'DamagedHelmet Pro X1',
    category: 'electronics',
    price: 12999,
    originalPrice: 17999,
    rating: 4.7,
    reviewCount: 238,
    stock: 14,
    badge: 'Best Seller',
    description:
      'Military-grade composite helmet with integrated AR visor and 360° environmental sensors. Bluetooth 5.4 with 40hr battery life.',
    features: ['AR Display', 'Bluetooth 5.4', '40hr Battery', 'IP68 Rated'],
    images: [
      'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=800',
      'https://images.unsplash.com/photo-1583394293214-0b7d8f7c5c3a?w=800',
    ],
    modelUrl: `${KHRONOS}/DamagedHelmet/glTF-Binary/DamagedHelmet.glb`,
  },
  {
    id: 'p002',
    name: 'FlightHelmet Commander',
    category: 'electronics',
    price: 22500,
    originalPrice: 28000,
    rating: 4.9,
    reviewCount: 112,
    stock: 5,
    badge: 'Premium',
    description:
      'Authentic flight simulation helmet with full audio isolation, HUD projection, and 360° padded comfort system.',
    features: ['HUD Projection', 'Audio Isolation', 'HUD Compatible', 'Lightweight'],
    images: [
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
    ],
    modelUrl: `${KHRONOS}/FlightHelmet/glTF-Binary/FlightHelmet.glb`,
  },
  {
    id: 'p003',
    name: 'AirPods Max Ultra',
    category: 'electronics',
    price: 8499,
    originalPrice: 9999,
    rating: 4.6,
    reviewCount: 445,
    stock: 32,
    badge: null,
    description:
      'Over-ear noise-cancelling headphones with spatial audio, 35hr playback, and premium aluminium cups.',
    features: ['Active Noise Cancellation', 'Spatial Audio', '35hr Battery', 'Aluminium Build'],
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
    ],
    modelUrl: `${KHRONOS}/DamagedHelmet/glTF-Binary/DamagedHelmet.glb`,
  },
  {
    id: 'p004',
    name: 'SteelDuck Gaming Mouse',
    category: 'electronics',
    price: 3200,
    originalPrice: 4500,
    rating: 4.4,
    reviewCount: 891,
    stock: 67,
    badge: 'Hot Deal',
    description:
      '26000 DPI optical sensor, 8-zone RGB, ultralight honeycomb shell at 58g. Plug-and-play USB-C charging.',
    features: ['26000 DPI', 'RGB Lighting', '58g Ultralight', 'USB-C Charging'],
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800',
    ],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },

  // ── Apparel ─────────────────────────────────────────────────────────
  {
    id: 'p005',
    name: 'AeroKnit Runner Pro',
    category: 'apparel',
    price: 6800,
    originalPrice: 8500,
    rating: 4.8,
    reviewCount: 326,
    stock: 21,
    badge: 'New',
    description:
      'Adaptive knit upper with carbon fibre plate midsole. Engineered for sub-4 minute pace running.',
    features: ['Carbon Fibre Plate', 'Adaptive Knit', 'Breathable', '200g Weight'],
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800',
    ],
    modelUrl: `${KHRONOS}/Fox/glTF-Binary/Fox.glb`,
  },
  {
    id: 'p006',
    name: 'CloudFlex Jacket',
    category: 'apparel',
    price: 4200,
    originalPrice: 5500,
    rating: 4.5,
    reviewCount: 178,
    stock: 40,
    badge: null,
    description:
      'Ultra-packable windproof shell. Stuffs into its own chest pocket. Weighs 190g. Perfect for monsoon season.',
    features: ['Windproof', 'Packable', '190g', 'Waterproof Zippers'],
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
    ],
    modelUrl: `${KHRONOS}/Fox/glTF-Binary/Fox.glb`,
  },
  {
    id: 'p007',
    name: 'TechFleece Hoodie Elite',
    category: 'apparel',
    price: 3500,
    originalPrice: 4200,
    rating: 4.3,
    reviewCount: 524,
    stock: 89,
    badge: null,
    description:
      'Engineered fleece with articulated panels. Moisture-wicking interior with brushed finish exterior.',
    features: ['Moisture Wicking', 'Articulated Panels', 'Brushed Fleece', 'Zip Pockets'],
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800',
      'https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?w=800',
    ],
    modelUrl: `${KHRONOS}/Fox/glTF-Binary/Fox.glb`,
  },

  // ── Home & Living ────────────────────────────────────────────────────
  {
    id: 'p008',
    name: 'ErgoForm Office Chair',
    category: 'home',
    price: 18500,
    originalPrice: 24000,
    rating: 4.9,
    reviewCount: 204,
    stock: 8,
    badge: 'Editor\'s Pick',
    description:
      'Full lumbar adaptive support with 4D armrests and breathable mesh back. Built for 10+ hour sessions.',
    features: ['4D Armrests', 'Lumbar Support', 'Mesh Back', '10yr Warranty'],
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    ],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
  {
    id: 'p009',
    name: 'Nordic Desk Lamp XL',
    category: 'home',
    price: 2800,
    originalPrice: 3500,
    rating: 4.6,
    reviewCount: 143,
    stock: 55,
    badge: null,
    description:
      'Tunable warm-to-cool white LED, 5-level brightness, wireless charging base, and USB-C port.',
    features: ['Tunable White', 'Wireless Charging', 'Touch Dimmer', 'USB-C Port'],
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
      'https://images.unsplash.com/photo-1513506003901-1e6a35f72727?w=800',
    ],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
  {
    id: 'p010',
    name: 'AromaCraft Diffuser Pro',
    category: 'home',
    price: 1900,
    originalPrice: 2500,
    rating: 4.4,
    reviewCount: 312,
    stock: 120,
    badge: 'Popular',
    description:
      '400ml ultrasonic diffuser with 7-color LED mood light, auto-shutoff, and whisper-quiet operation.',
    features: ['400ml Capacity', '7-Color LED', 'Auto Shutoff', 'Whisper Quiet'],
    images: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800',
    ],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },

  // ── Beauty & Personal Care ─────────────────────────────────────────
  {
    id: 'p011',
    name: 'GlowLab Serum 30ml',
    category: 'beauty',
    price: 1450,
    originalPrice: 1900,
    rating: 4.7,
    reviewCount: 678,
    stock: 200,
    badge: 'Trending',
    description:
      '10% Vitamin C + Hyaluronic Acid + Niacinamide. Dermatologist tested. Visible results in 7 days.',
    features: ['10% Vit C', 'Hyaluronic Acid', 'Niacinamide', 'Dermatologist Tested'],
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800',
    ],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
  {
    id: 'p012',
    name: 'PureWave Sonic Cleanser',
    category: 'beauty',
    price: 2200,
    originalPrice: 2900,
    rating: 4.5,
    reviewCount: 233,
    stock: 45,
    badge: null,
    description:
      'Sonic frequency face cleanser with silicone bristles. 3 modes, IPX7 waterproof, USB-C charging.',
    features: ['Sonic Cleansing', 'Silicone Bristles', 'IPX7 Waterproof', '3 Modes'],
    images: [
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800',
    ],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },

  // ── Sports & Fitness ────────────────────────────────────────────────
  {
    id: 'p013',
    name: 'PowerBand Resistance Set',
    category: 'sports',
    price: 890,
    originalPrice: 1200,
    rating: 4.3,
    reviewCount: 1104,
    stock: 300,
    badge: null,
    description:
      '5-band loop resistance set (10–50kg). Natural latex, anti-snap, includes carry bag.',
    features: ['5 Resistance Levels', 'Natural Latex', 'Anti-Snap', 'Carry Bag'],
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    ],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
  {
    id: 'p014',
    name: 'TrackMate Smart Watch',
    category: 'sports',
    price: 5500,
    originalPrice: 7000,
    rating: 4.6,
    reviewCount: 387,
    stock: 27,
    badge: 'New Arrival',
    description:
      '1.47" AMOLED, GPS, SpO2, 100+ workout modes, 14-day battery, IP68, Android & iOS compatible.',
    features: ['AMOLED Display', 'Built-in GPS', 'SpO2 Sensor', '14-Day Battery'],
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
    ],
    modelUrl: `${KHRONOS}/DamagedHelmet/glTF-Binary/DamagedHelmet.glb`,
  },
  {
    id: 'p015',
    name: 'YogaMat Supreme 6mm',
    category: 'sports',
    price: 1200,
    originalPrice: 1600,
    rating: 4.4,
    reviewCount: 562,
    stock: 180,
    badge: null,
    description:
      'Extra-grip natural rubber base with 6mm PU top. Alignment lines, sweat-resistant, eco-certified.',
    features: ['6mm Thick', 'Natural Rubber', 'Alignment Lines', 'Eco-Certified'],
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    ],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
  // Additional products
  {
    id: 'p016',
    name: 'Wireless Charging Pad 15W',
    category: 'electronics',
    price: 1800,
    originalPrice: 2400,
    rating: 4.2,
    reviewCount: 219,
    stock: 90,
    badge: null,
    description: '15W Qi2 fast wireless charger. Ultra-thin 5mm profile, LED indicator, universal compatibility.',
    features: ['15W Qi2', 'Ultra-Thin 5mm', 'Universal Compatible', 'LED Indicator'],
    images: ['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800'],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
  {
    id: 'p017',
    name: 'BambooWeave Tote Bag',
    category: 'apparel',
    price: 950,
    originalPrice: 1300,
    rating: 4.5,
    reviewCount: 88,
    stock: 140,
    badge: 'Eco',
    description: 'Handwoven bamboo-fibre tote. 15L capacity, reinforced handles, laptop compartment, washable.',
    features: ['Bamboo Fibre', '15L Capacity', 'Laptop Compartment', 'Machine Washable'],
    images: ['https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800'],
    modelUrl: `${KHRONOS}/Fox/glTF-Binary/Fox.glb`,
  },
  {
    id: 'p018',
    name: 'SmartPlant Pot WiFi',
    category: 'home',
    price: 2100,
    originalPrice: 2800,
    rating: 4.1,
    reviewCount: 67,
    stock: 35,
    badge: null,
    description: 'Self-watering smart planter with soil moisture sensor, app control, and UV growth light ring.',
    features: ['Auto-Watering', 'Moisture Sensor', 'App Control', 'UV Growth Light'],
    images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800'],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
  {
    id: 'p019',
    name: 'ScentCraft Gift Set',
    category: 'beauty',
    price: 2500,
    originalPrice: 3200,
    rating: 4.8,
    reviewCount: 441,
    stock: 60,
    badge: 'Gift Pick',
    description: 'Luxury 5-piece perfume collection in signature musk, oud, citrus, floral, and oceanic notes.',
    features: ['5 Fragrances', '30ml Each', 'Gift Box', 'Long-Lasting'],
    images: ['https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=800'],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
  {
    id: 'p020',
    name: 'FoamRoller Pro 90cm',
    category: 'sports',
    price: 1100,
    originalPrice: 1500,
    rating: 4.6,
    reviewCount: 329,
    stock: 75,
    badge: null,
    description: 'High-density EPP foam roller. Grid texture for trigger point therapy. 90cm full-body length.',
    features: ['High-Density EPP', 'Grid Texture', '90cm Length', 'Trigger Point'],
    images: ['https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800'],
    modelUrl: `${KHRONOS}/Duck/glTF-Binary/Duck.glb`,
  },
];

export const getFeaturedProducts = () => products.filter((_, i) => i < 8);

export const getProductById = (id) => products.find((p) => p.id === id);

export const getProductsByCategory = (category) =>
  category === 'all' ? products : products.filter((p) => p.category === category);

export const getRelatedProducts = (product, limit = 4) =>
  products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
