export interface SlideMeta {
  id: number;
  slug: string;
  kicker: string;
  title: string;
  isLightBg: boolean;
  ambientClass: string;
  durationMs: number;
}

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    slug: 'intro',
    kicker: 'Edición Anual · 2026',
    title: 'Samplia Wrapped 2026',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_30%_25%,rgba(230,28,61,0.38),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(204,255,0,0.2),transparent_55%)]',
    durationMs: 7000,
  },
  {
    id: 2,
    slug: 'comunidad',
    kicker: '01 · Comunidad',
    title: 'Una comunidad imparable',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_30%,rgba(230,28,61,0.45),transparent_60%)]',
    durationMs: 7000,
  },
  {
    id: 3,
    slug: 'estadio',
    kicker: '02 · Escala real',
    title: 'Llenamos estadios',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_40%,rgba(255,46,126,0.4),transparent_60%)]',
    durationMs: 7000,
  },
  {
    id: 4,
    slug: 'pulso-activo',
    kicker: '03 · Pulso mensual',
    title: 'Picos y valles de 2026',
    isLightBg: true,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_35%,rgba(255,90,31,0.28),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 5,
    slug: 'escaneos',
    kicker: '04 · Interacciones',
    title: 'Millones de escaneos',
    isLightBg: true,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_40%,rgba(204,255,0,0.25),transparent_60%)]',
    durationMs: 7000,
  },
  {
    id: 6,
    slug: 'frecuencia-semanal',
    kicker: '05 · Hábito semanal',
    title: 'El ritual de los viernes',
    isLightBg: true,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_35%,rgba(255,90,31,0.35),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 7,
    slug: 'velocidad-rachas',
    kicker: '06 · Velocidad',
    title: 'Más rápido que nunca',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_35%,rgba(45,75,255,0.35),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 8,
    slug: 'fidelidad',
    kicker: '07 · Fidelidad',
    title: 'Quien prueba, repite',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_40%,rgba(255,46,126,0.38),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 9,
    slug: 'categorias',
    kicker: '08 · Categorías',
    title: 'Lo que más elegiste',
    isLightBg: true,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_40%,rgba(230,28,61,0.25),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 10,
    slug: 'canal-digital',
    kicker: '09 · Canal Digital',
    title: 'Top Campañas Digital',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.35),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 11,
    slug: 'canal-maquinas',
    kicker: '10 · Canal Máquinas',
    title: 'Top Campañas Máquinas',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_35%,rgba(230,28,61,0.42),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 12,
    slug: 'canal-tiendas',
    kicker: '11 · Canal Tiendas',
    title: 'Top Campañas Tiendas',
    isLightBg: true,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_40%,rgba(204,255,0,0.28),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 13,
    slug: 'encuestas',
    kicker: '12 · Tu opinión',
    title: 'La voz de la comunidad',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_50%_35%,rgba(30,58,255,0.42),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 14,
    slug: 'outro',
    kicker: '13 · Cierre 2026',
    title: '¡Gracias por probar 2026!',
    isLightBg: false,
    ambientClass: 'bg-[radial-gradient(circle_at_30%_30%,rgba(230,28,61,0.4),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(255,46,126,0.35),transparent_55%)]',
    durationMs: 9000,
  },
];

export const WEEKLY_FREQUENCY = [
  { day: 'Lun', pct: 10, heightPct: 42 },
  { day: 'Mar', pct: 11, heightPct: 46 },
  { day: 'Mié', pct: 13, heightPct: 54 },
  { day: 'Jue', pct: 15, heightPct: 62 },
  { day: 'Vie', pct: 24, heightPct: 100, peak: true },
  { day: 'Sáb', pct: 19, heightPct: 79 },
  { day: 'Dom', pct: 8, heightPct: 33 },
];

export const LOYALTY_TIERS = [
  { label: '1 muestra al año', tier: 'Curiosos', pct: 18, users: '257.130', barColor: 'bg-[#0D0D11]' },
  { label: '2–4 muestras', tier: 'Exploradores', pct: 34, users: '485.690', barColor: 'bg-[#E61C3D]' },
  { label: '5–9 muestras', tier: 'Habituales', pct: 29, users: '414.265', barColor: 'bg-[#1E3AFF]' },
  { label: '10+ muestras', tier: 'Super-Samplers', pct: 19, users: '271.415', barColor: 'bg-[#FF5A1F]' },
];

export const CATEGORY_BENTO = [
  {
    name: 'Alimentación y Bebidas',
    total: '1.614.020',
    pct: '42%',
    bg: 'bg-[#0D0D11] text-white',
    accent: 'text-[#CCFF00]',
    span: 'col-span-2',
  },
  {
    name: 'Belleza y Cuidado',
    total: '1.076.015',
    pct: '28%',
    bg: 'bg-[#E61C3D] text-white',
    accent: 'text-[#FFF6EC]',
    span: 'col-span-1',
  },
  {
    name: 'Snacks y Café',
    total: '691.724',
    pct: '18%',
    bg: 'bg-[#CCFF00] text-[#0D0D11]',
    accent: 'text-[#0D0D11]',
    span: 'col-span-1',
  },
  {
    name: 'Hogar y Mascotas',
    total: '461.151',
    pct: '12%',
    bg: 'bg-[#1E3AFF] text-white',
    accent: 'text-[#CCFF00]',
    span: 'col-span-2',
  },
];

export const DIGITAL_CAMPAIGNS = [
  { rank: '01', brand: "L'Oréal Paris", product: 'Revitalift Laser Serum', units: '148.200' },
  { rank: '02', brand: 'Nespresso', product: 'Vertuo Pop Edición Limitada', units: '124.500' },
  { rank: '03', brand: 'Garnier', product: 'Vitamin C Glow Booster', units: '109.800' },
];

export const MACHINE_CAMPAIGNS = [
  { rank: '01', brand: 'Red Bull', product: 'Zero Sugar 250 ml', units: '236.400' },
  { rank: '02', brand: 'Lindt', product: 'Excellence 70% Cacao', units: '194.120' },
  { rank: '03', brand: 'KitKat', product: 'Chunky Hazelnut Cream', units: '172.850' },
];

export const STORE_CAMPAIGNS = [
  { rank: '01', brand: 'Oatly', product: 'Barista Edition 1L', units: '118.600' },
  { rank: '02', brand: 'Danone YoPRO', product: 'Proteína Vainilla 160 g', units: '96.450' },
  { rank: '03', brand: 'Ariel', product: 'PODS All-in-1 Original', units: '84.900' },
];

export const SHARE_SUMMARY_TEXT =
  'Samplia Wrapped 2026: 1.428.500 samplers, 3.842.910 muestras entregadas (+22,4% comunidad) y 1.920.450 opiniones reales. #SampliaWrapped2026';
