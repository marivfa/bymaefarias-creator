export type PortfolioCategory = 'food' | 'motherhood-lifestyle' | 'travel-hospitality' | 'home-lifestyle' | 'beauty';

export type PortfolioItem = {
  slug: string;
  category: PortfolioCategory;
  contentLanguage?: 'en' | 'es';
  title: { en: string; es: string };
  eyebrow: { en: string; es: string };
  reelUrl?: string;
  brand?: string;
  collaborationType?: 'gifted' | 'paid';
  videoSrc?: string;
  poster?: string;
};

export const portfolio: PortfolioItem[] = [
  {
    slug: 'clever-fox-play',
    category: 'motherhood-lifestyle',
    title: { en: 'Preschool Activity Book', es: 'Libro de actividades preescolares' },
    eyebrow: { en: 'Motherhood · Product demo', es: 'Maternidad · Demostración de producto' },
    brand: 'Clever Fox Play',
    collaborationType: 'gifted',
    reelUrl: 'https://www.instagram.com/reel/DfyQJDXo46r/?utm_source=ig_web_copy_link&obrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==',
    videoSrc: '/videos/clever-fox-play.mp4',
    poster: '/images/posters/clever-fox-play.jpg',
  },
  {
    slug: 'caribbean-getaway',
    category: 'travel-hospitality',
    contentLanguage: 'en',
    title: { en: 'Caribbean Getaway', es: 'Escapada al Caribe' },
    eyebrow: { en: 'Hospitality · Experience storytelling ', es: 'Hospitalidad · Storytelling de experiencias' },
    videoSrc: '/videos/caribbean-getaway.mp4',
    poster: '/images/posters/caribbean-getaway.jpg',
  }
  ,
  {
    slug: 'beauty-hairmask',
    category: 'beauty',
    contentLanguage: 'en',
    title: { en: 'Hair Care Routine', es: 'Rutina para el cabello' },
    eyebrow: { en: 'Talking Head · Product Demo', es: 'Talking Head · Product Demo' },
    videoSrc: '/videos/beauty-hairmask.mov',
    poster: '/images/posters/beauty-hairmask.jpeg',
  },
  {
    slug: 'home-bedding',
    category: 'home-lifestyle',
    contentLanguage: 'en',
    title: { en: 'Bedroom Reset', es: 'Bedroom Reset' },
    eyebrow: { en: 'Product Styling · Lifestyle B-roll', es: 'Product Styling · Lifestyle B-roll' },
    videoSrc: '/videos/home-bedding.mov',
    poster: '/images/posters/home-bedding.jpeg',
  },
  {
    slug: 'plantains-chips',
    category: 'food',
    title: { en: 'Homemade Plantain Chips', es: 'Chips de plátano caseros' },
    eyebrow: { en: 'Food · Recipe · B-roll', es: 'Comida · Receta · B-roll' },
    reelUrl: 'https://www.instagram.com/reel/Dg5Xl2WI9wM/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    videoSrc: '/videos/plantains-chips.mov',
    poster: '/images/posters/plantains-chips.jpeg',
  },
  {
    slug: 'parfait-granola',
    category: 'food',
    title: { en: 'Granola Yogurt Parfait', es: 'Parfait de yogur y granola' },
    eyebrow: { en: 'Food · Product Integration · B-roll', es: 'Comida · Integración de producto · B-roll' },
    reelUrl: 'https://www.instagram.com/reel/DgYKiowo0U_/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    videoSrc: '/videos/parfait-granola.mov',
    poster: '/images/posters/parfait-granola.jpeg',
  },
    {
    slug: 'yuca-waffles',
    category: 'food',
    title: {
      en: 'Yuca Waffles',
      es: 'Waffles de yuca'
    },
    eyebrow: {
      en: 'Food · Organic product integration',
      es: 'Comida · Integración orgánica de producto'
    },
    reelUrl: 'https://www.instagram.com/reel/Dd_pXYwOO0w/?utm_source=ig_web_copy_link&srtk=MzRlODBiNWFlZA==',
    videoSrc: '/videos/yuca-waffles.mp4',
    poster: '/images/posters/yuca-waffles.jpg',
  },
  {
    slug: 'funche',
    category: 'food',
    title: { en: 'Funche', es: 'Funche' },
    eyebrow: { en: 'Food · Organic integration', es: 'Food · Integración orgánica' },
    reelUrl: 'https://www.instagram.com/reel/DdNeCnpOL5I/',
    videoSrc: '/videos/funche.mp4',
    poster: '/images/posters/funche.jpg',
  },
  {
    slug: 'cooking-with-my-toddler',
    category: 'motherhood-lifestyle',
    title: { en: 'Cooking with my toddler', es: 'Cocinando con mi toddler' },
    eyebrow: { en: 'Motherhood · Lifestyle', es: 'Maternidad · Lifestyle' },
    reelUrl: 'https://www.instagram.com/reel/DcufKbBu16b/',
    videoSrc: '/videos/cooking-with-toddler.mp4',
    poster: '/images/posters/cooking-with-toddler.jpg',
  },
  {
    slug: 'meal-prep',
    category: 'food',
    title: { en: 'Meal Prep', es: 'Meal Prep' },
    eyebrow: { en: 'Food · Product placement', es: 'Food · Product placement' },
    reelUrl: 'https://www.instagram.com/reel/DdHNPSmu1KK/',
    videoSrc: '/videos/meal-prep.mp4',
    poster: '/images/posters/meal-prep.jpg',
  },
  {
    slug: 'toddler-travel',
    category: 'travel-hospitality',
    title: { en: 'Toddler travel essentials', es: 'Esenciales de viaje con toddler' },
    eyebrow: { en: 'Motherhood · Everyday lifestyle', es: 'Maternidad · Vida cotidiana' },
    reelUrl: 'https://www.instagram.com/reel/Dcbn3NLxHX2/',
    videoSrc: '/videos/toddler-travel.mp4',
    poster: '/images/posters/toddler-travel.jpg',
  },
];

export const topReel = {
  slug: 'venezuela-150',
  title: { en: '$150 to enter Venezuela', es: '$150 para entrar a Venezuela' },
  description: {
    en: 'Organic storytelling about my travel experience in Venezuela.',
    es: 'Storytelling orgánico sobre mi experiencia viajando a Venezuela.'
  },
  reelUrl: 'https://www.instagram.com/reel/Dbv1PJaOCGn/',
  videoSrc: '/videos/venezuela-150.mp4',
  poster: '/images/posters/venezuela-150.jpg',
  stats: [
    { value: '286K+', label: { en: 'views', es: 'views' } },
    { value: '3.6K', label: { en: 'shares', es: 'shares' } },
    { value: '1.7K', label: { en: 'saves', es: 'saves' } },
    { value: '453', label: { en: 'follows', es: 'follows' } },
  ]
};
