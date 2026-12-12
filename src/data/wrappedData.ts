import { CorporateSurface } from '../components/LavaLampBackground';

export interface SlideMeta {
  id: number;
  slug: string;
  kicker: string;
  title: string;
  surface: CorporateSurface;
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
    surface: 'red',
    isLightBg: false,
    ambientClass:
      'bg-[radial-gradient(circle_at_30%_25%,rgba(199,51,70,0.48),transparent_58%),radial-gradient(circle_at_75%_75%,rgba(203,74,95,0.32),transparent_58%)]',
    durationMs: 7000,
  },
  {
    id: 2,
    slug: 'comunidad',
    kicker: '01 · Comunidad',
    title: 'Una comunidad imparable',
    surface: 'white',
    isLightBg: true,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_30%,rgba(241,216,222,0.35),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(199,51,70,0.22),transparent_55%)]',
    durationMs: 7000,
  },
  {
    id: 3,
    slug: 'estadio',
    kicker: '02 · Escala real',
    title: 'Hazte la idea de cuántos somos',
    surface: 'dark',
    isLightBg: false,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_40%,rgba(199,51,70,0.45),transparent_60%)]',
    durationMs: 7000,
  },
  // Screen 03 ('pulso-activo') hidden per user request
  {
    id: 4,
    slug: 'escaneos',
    kicker: '03 · Interacciones',
    title: 'Millones de escaneos',
    surface: 'pink',
    isLightBg: true,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_40%,rgba(241,216,222,0.38),transparent_60%)]',
    durationMs: 7000,
  },
  {
    id: 7,
    slug: 'velocidad-rachas',
    kicker: '04 · Actividad en la app',
    title: 'Tu rutina en la app',
    surface: 'dark',
    isLightBg: false,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_35%,rgba(199,51,70,0.42),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 8,
    slug: 'fidelidad',
    kicker: '05 · Fidelidad',
    title: 'Quien prueba, repite',
    surface: 'pink',
    isLightBg: true,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_40%,rgba(241,216,222,0.38),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 5,
    slug: 'media-usuario',
    kicker: '06 · Media por usuario',
    title: '4 samplings de media',
    surface: 'cream',
    isLightBg: true,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_35%,rgba(220,151,173,0.35),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 9,
    slug: 'categorias',
    kicker: '07 · Categorías',
    title: 'Lo que más elegiste',
    surface: 'cream',
    isLightBg: true,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_40%,rgba(203,74,95,0.28),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 10,
    slug: 'canal-digital',
    kicker: '08 · Canal Digital',
    title: 'Top Campañas Digital',
    surface: 'dark',
    isLightBg: false,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_35%,rgba(199,51,70,0.40),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 11,
    slug: 'canal-maquinas',
    kicker: '09 · Canal Máquinas',
    title: 'Top Campañas Máquinas',
    surface: 'red',
    isLightBg: false,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_35%,rgba(199,51,70,0.48),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 12,
    slug: 'canal-tiendas',
    kicker: '10 · Canal Tiendas',
    title: 'Top Campañas Tiendas',
    surface: 'white',
    isLightBg: true,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_40%,rgba(241,216,222,0.34),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 13,
    slug: 'encuestas',
    kicker: '11 · Tu opinión',
    title: 'La voz de la comunidad',
    surface: 'pink',
    isLightBg: true,
    ambientClass:
      'bg-[radial-gradient(circle_at_50%_35%,rgba(220,151,173,0.38),transparent_60%)]',
    durationMs: 7500,
  },
  {
    id: 14,
    slug: 'outro',
    kicker: '12 · Cierre 2026',
    title: '¡Gracias por probar 2026!',
    surface: 'red',
    isLightBg: false,
    ambientClass:
      'bg-[radial-gradient(circle_at_30%_30%,rgba(199,51,70,0.50),transparent_58%),radial-gradient(circle_at_70%_70%,rgba(122,31,42,0.45),transparent_58%)]',
    durationMs: 9000,
  },
];

export const WEEKLY_FREQUENCY = [
  { day: 'Lun', pct: 6, heightPct: 18 },
  { day: 'Mar', pct: 7, heightPct: 21 },
  { day: 'Mié', pct: 8, heightPct: 24 },
  { day: 'Jue', pct: 10, heightPct: 29 },
  { day: 'Vie', pct: 34, heightPct: 100, peak: true },
  { day: 'Sáb', pct: 29, heightPct: 85 },
  { day: 'Dom', pct: 6, heightPct: 18 },
];

export const LOYALTY_TIERS = [
  { label: '1 muestra al año', tier: 'Curiosos', pct: 18, users: '257.130', barColor: 'bg-[#dc97ad]' },
  { label: '2–4 muestras', tier: 'Exploradores', pct: 34, users: '485.690', barColor: 'bg-[#c73346]' },
  { label: '5–9 muestras', tier: 'Habituales', pct: 29, users: '414.265', barColor: 'bg-[#cb4a5f]' },
  { label: '10+ muestras', tier: 'Super-Tryers', pct: 19, users: '271.415', barColor: 'bg-[#0a0a0a]' },
];

export const CATEGORY_BENTO = [
  {
    name: 'Alimentación y Bebidas',
    total: '1.614.020',
    pct: '42%',
    bg: 'bg-[#c73346] text-white border-[#c73346]',
    accent: 'text-[#f1d8de]',
    span: 'col-span-2',
  },
  {
    name: 'Belleza y Cuidado',
    total: '1.076.015',
    pct: '28%',
    bg: 'bg-white text-[#0a0a0a] border-[#e6e6e6]',
    accent: 'text-[#c73346]',
    span: 'col-span-1',
  },
  {
    name: 'Snacks y Café',
    total: '691.724',
    pct: '18%',
    bg: 'bg-[#f1d8de] text-[#0a0a0a] border-[#dc97ad]/50',
    accent: 'text-[#7a1f2a]',
    span: 'col-span-1',
  },
  {
    name: 'Hogar y Mascotas',
    total: '461.151',
    pct: '12%',
    bg: 'bg-[#0a0a0a] text-white border-[#0a0a0a]',
    accent: 'text-[#f1d8de]',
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
  'Samplia Wrapped 2026: 1.428.500 tryers, 2.416.369 muestras entregadas (+22,4% comunidad) y 1.920.450 opiniones reales. Turning tryers into buyers. #SampliaWrapped2026';
