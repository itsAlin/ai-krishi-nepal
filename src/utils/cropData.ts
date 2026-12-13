/**
 * Agronomy dataset for Nepali crops.
 * NPK rates are kg per hectare (standard NARD / DoA recommendations).
 * Stage offsets are days from sowing/planting, used by the calendar generator.
 */

export type StageKind = "sow" | "feed" | "water" | "protect" | "care" | "harvest";

export interface CropStage {
  day: number;
  name: string;
  ne: string;
  task: string;
  kind: StageKind;
}

export interface CropInfo {
  id: string;
  name: string;
  ne: string;
  emoji: string;
  category: string;
  /** [N, P2O5, K2O] in kg per hectare */
  npk: [number, number, number];
  /** Additional organic / special note */
  organic: string;
  durationDays: number;
  season: string;
  plantWindow: string;
  spacing: string;
  seedRate: string;
  avgYieldKgHa: number;
  waterNeed: string;
  soil: string;
  /** Split of N across stages (basal / topdress 1 / topdress 2) */
  nSplit: [number, number, number];
  diseases: string[];
  stages: CropStage[];
}

const GENERIC_STAGES = (d: number): CropStage[] => [
  { day: 0, name: "Land Preparation & Sowing", ne: "जमिन तयारी र बीउ रोपण", task: "Plough 2-3 times, level the field, apply basal fertilizer and sow.", kind: "sow" },
  { day: Math.round(d * 0.15), name: "Germination Check", ne: "उम्रने जाँच", task: "Verify germination; re-sow gaps immediately.", kind: "care" },
  { day: Math.round(d * 0.3), name: "First Top Dressing", ne: "पहिलो थप मल", task: "Apply first nitrogen split + weed the rows.", kind: "feed" },
  { day: Math.round(d * 0.45), name: "Irrigation & Pest Scout", ne: "सिँचाइ र कीरा जाँच", task: "Irrigate if no rain; scout leaves for insects and lesions.", kind: "water" },
  { day: Math.round(d * 0.6), name: "Second Top Dressing", ne: "दोस्रो थप मल", task: "Apply remaining nitrogen at flowering/fruit set.", kind: "feed" },
  { day: Math.round(d * 0.75), name: "Disease Watch", ne: "रोग निगरानी", task: "Peak disease pressure — scan leaves with the AI detector.", kind: "protect" },
  { day: d, name: "Harvest", ne: "बाली भित्र्याउने", task: "Harvest at maturity, grade produce and check market prices before selling.", kind: "harvest" },
];

export const CROPS: CropInfo[] = [
  {
    id: "rice", name: "Rice / Paddy", ne: "धान", emoji: "🌾", category: "Cereal",
    npk: [100, 60, 40], organic: "FYM 10 t/ha at final ploughing",
    durationDays: 150, season: "Monsoon (Kharif)", plantWindow: "Asar–Shrawan (mid Jun – mid Aug)",
    spacing: "20 × 15 cm", seedRate: "25 kg/ha (nursery 4 kg)", avgYieldKgHa: 4500,
    waterNeed: "Very high — 1200-2500 mm; standing water till flowering",
    soil: "Clay loam to clay, pH 5.5–7.0",
    nSplit: [40, 30, 30],
    diseases: ["Rice Blast", "Bacterial Leaf Blight", "Sheath Blight", "Brown Spot"],
    stages: [
      { day: 0, name: "Nursery Sowing", ne: "बेर्ना रोपण", task: "Sow pre-soaked seed in raised nursery bed; apply basal DAP.", kind: "sow" },
      { day: 25, name: "Main Field Prep", ne: "खेत तयारी", task: "Puddle field, level, apply FYM 10 t/ha + full P & K + 40% N.", kind: "feed" },
      { day: 30, name: "Transplanting", ne: "रोपाइँ", task: "Transplant 25-day seedlings at 20×15 cm, 3-4 seedlings per hill.", kind: "care" },
      { day: 45, name: "First Top Dressing", ne: "पहिलो थप मल", task: "Apply 30% urea at tillering; maintain 5 cm standing water.", kind: "feed" },
      { day: 70, name: "Weeding & Irrigation", ne: "गोडमेल र सिँचाइ", task: "Cono-weeder twice; keep continuous submergence.", kind: "water" },
      { day: 95, name: "Second Top Dressing", ne: "दोस्रो थप मल", task: "Apply remaining 30% urea at panicle initiation.", kind: "feed" },
      { day: 110, name: "Flowering / Blast Watch", ne: "फूल फुल्ने / धमक", task: "Highest blast risk — scan leaves, keep water shallow.", kind: "protect" },
      { day: 135, name: "Drain the Field", ne: "खेत सुकाउने", task: "Drain water 10-15 days before harvest for uniform ripening.", kind: "care" },
      { day: 150, name: "Harvest & Thresh", ne: "बाली काट्ने र दाइँ", task: "Harvest at 80% golden grains; dry to 14% moisture.", kind: "harvest" },
    ],
  },
  {
    id: "maize", name: "Maize / Corn", ne: "मकै", emoji: "🌽", category: "Cereal",
    npk: [120, 60, 40], organic: "FYM 8 t/ha at land prep",
    durationDays: 120, season: "Spring & Monsoon", plantWindow: "Chaitra–Baisakh (hills) / Asar (Terai)",
    spacing: "60 × 25 cm", seedRate: "20 kg/ha", avgYieldKgHa: 3500,
    waterNeed: "Moderate — critical at tasseling & silking",
    soil: "Loam to sandy loam, pH 5.5–7.5",
    nSplit: [50, 25, 25],
    diseases: ["Northern Leaf Blight", "Fall Armyworm", "Common Rust", "Stem Borer"],
    stages: GENERIC_STAGES(120),
  },
  {
    id: "wheat", name: "Wheat", ne: "गहुँ", emoji: "🌿", category: "Cereal",
    npk: [100, 50, 50], organic: "FYM 6 t/ha",
    durationDays: 140, season: "Winter (Rabi)", plantWindow: "Kartik–Mangsir (Nov–Dec)",
    spacing: "20 cm rows", seedRate: "100 kg/ha (irrigated)", avgYieldKgHa: 2800,
    waterNeed: "3-4 irrigations: crown root, tillering, flowering, grain fill",
    soil: "Clay loam, pH 6.0–7.5",
    nSplit: [50, 25, 25],
    diseases: ["Yellow Rust", "Brown Rust", "Powdery Mildew", "Loose Smut"],
    stages: GENERIC_STAGES(140),
  },
  {
    id: "potato", name: "Potato", ne: "आलु", emoji: "🥔", category: "Tuber",
    npk: [100, 100, 60], organic: "FYM 15 t/ha (well decomposed)",
    durationDays: 100, season: "Winter / Spring", plantWindow: "Aswin–Kartik (Sep–Nov) or Falgun–Chaitra",
    spacing: "60 × 25 cm", seedRate: "1500 kg tubers/ha", avgYieldKgHa: 20000,
    waterNeed: "High at tuber initiation; stop 10 days before harvest",
    soil: "Sandy loam, well drained, pH 5.5–6.5",
    nSplit: [50, 50, 0],
    diseases: ["Late Blight", "Early Blight", "Black Scurf", "Bacterial Wilt"],
    stages: GENERIC_STAGES(100),
  },
  {
    id: "tomato", name: "Tomato", ne: "गोलभेडा", emoji: "🍅", category: "Vegetable",
    npk: [120, 80, 80], organic: "FYM 20 t/ha + neem cake 250 kg/ha",
    durationDays: 120, season: "All season (protected)", plantWindow: "Nursery Feb–Mar / Jul–Aug",
    spacing: "60 × 45 cm", seedRate: "300 g/ha", avgYieldKgHa: 30000,
    waterNeed: "Frequent light irrigation; avoid waterlogging",
    soil: "Sandy loam to loam, pH 6.0–7.0",
    nSplit: [40, 30, 30],
    diseases: ["Late Blight", "Early Blight", "Bacterial Wilt", "Leaf Curl Virus", "Blossom End Rot"],
    stages: GENERIC_STAGES(120),
  },
  {
    id: "onion", name: "Onion", ne: "प्याज", emoji: "🧅", category: "Vegetable",
    npk: [100, 60, 60], organic: "FYM 15 t/ha",
    durationDays: 150, season: "Winter", plantWindow: "Kartik–Mangsir (nursery Oct)",
    spacing: "15 × 10 cm", seedRate: "8 kg/ha", avgYieldKgHa: 20000,
    waterNeed: "Light & frequent; stop 3 weeks before harvest for curing",
    soil: "Sandy loam, pH 6.0–7.5",
    nSplit: [50, 50, 0],
    diseases: ["Purple Blotch", "Thrips", "Downy Mildew", "Basal Rot"],
    stages: GENERIC_STAGES(150),
  },
  {
    id: "cauliflower", name: "Cauliflower", ne: "काउली", emoji: "🥦", category: "Vegetable",
    npk: [120, 80, 60], organic: "FYM 20 t/ha + Boron 5 kg/ha",
    durationDays: 90, season: "Winter", plantWindow: "Shrawan–Aswin (Aug–Oct)",
    spacing: "60 × 45 cm", seedRate: "400 g/ha", avgYieldKgHa: 20000,
    waterNeed: "Regular; water stress causes buttoning",
    soil: "Loam to clay loam, pH 6.0–7.0",
    nSplit: [50, 25, 25],
    diseases: ["Clubroot", "Black Rot", "Diamond Back Moth", "Boron Deficiency"],
    stages: GENERIC_STAGES(90),
  },
  {
    id: "cabbage", name: "Cabbage", ne: "बन्दा", emoji: "🥬", category: "Vegetable",
    npk: [120, 80, 60], organic: "FYM 20 t/ha",
    durationDays: 90, season: "Winter", plantWindow: "Shrawan–Aswin (Aug–Oct)",
    spacing: "45 × 45 cm", seedRate: "400 g/ha", avgYieldKgHa: 35000,
    waterNeed: "Frequent; consistent moisture prevents head splitting",
    soil: "Loam, pH 6.0–7.0 (limed if acidic)",
    nSplit: [50, 25, 25],
    diseases: ["Clubroot", "Black Rot", "Diamond Back Moth", "Aphids"],
    stages: GENERIC_STAGES(90),
  },
  {
    id: "chili", name: "Chili Pepper", ne: "खुर्सानी", emoji: "🌶️", category: "Vegetable",
    npk: [120, 80, 80], organic: "FYM 20 t/ha",
    durationDays: 150, season: "Spring–Autumn", plantWindow: "Nursery Falgun–Chaitra (Feb–Mar)",
    spacing: "60 × 45 cm", seedRate: "200 g/ha", avgYieldKgHa: 8000,
    waterNeed: "Moderate; overwatering drops flowers",
    soil: "Sandy loam, pH 6.0–7.0",
    nSplit: [40, 30, 30],
    diseases: ["Anthracnose", "Leaf Curl Virus", "Fruit Borer", "Bacterial Spot"],
    stages: GENERIC_STAGES(150),
  },
  {
    id: "cucumber", name: "Cucumber", ne: "काँक्रो", emoji: "🥒", category: "Vegetable",
    npk: [100, 60, 60], organic: "FYM 15 t/ha",
    durationDays: 70, season: "Spring–Summer", plantWindow: "Falgun–Chaitra (Feb–Apr)",
    spacing: "1 × 1 m", seedRate: "2 kg/ha", avgYieldKgHa: 25000,
    waterNeed: "High & consistent — bitter fruit if water stressed",
    soil: "Sandy loam, pH 6.0–7.0",
    nSplit: [50, 50, 0],
    diseases: ["Downy Mildew", "Powdery Mildew", "Fruit Fly", "Cucumber Mosaic"],
    stages: GENERIC_STAGES(70),
  },
  {
    id: "ginger", name: "Ginger", ne: "अदुवा", emoji: "🫚", category: "Spice",
    npk: [75, 50, 50], organic: "FYM 20 t/ha (heavy feeder)",
    durationDays: 240, season: "Pre-monsoon planting", plantWindow: "Falgun–Chaitra (Feb–Apr)",
    spacing: "30 × 15 cm", seedRate: "1500 kg rhizome/ha", avgYieldKgHa: 15000,
    waterNeed: "High rainfall 1500-3000 mm; needs good drainage",
    soil: "Loamy, well drained, pH 5.5–6.5",
    nSplit: [60, 40, 0],
    diseases: ["Rhizome Rot", "Bacterial Wilt", "Leaf Spot", "Shoot Borer"],
    stages: GENERIC_STAGES(240),
  },
  {
    id: "cardamom", name: "Large Cardamom", ne: "अलैंची", emoji: "🟤", category: "Spice",
    npk: [75, 50, 75], organic: "Compost 5 kg/clump/year",
    durationDays: 365, season: "Perennial", plantWindow: "Jestha–Ashar (May–Jul)",
    spacing: "2 × 2 m under shade", seedRate: "2500 suckers/ha", avgYieldKgHa: 400,
    waterNeed: "High humidity; irrigate in dry winter months",
    soil: "Forest loam, pH 5.0–6.5, 700–2000 m altitude",
    nSplit: [50, 50, 0],
    diseases: ["Chirke Virus", "Furke Virus", "Leaf Blight", "Ramularia Leaf Spot"],
    stages: GENERIC_STAGES(365),
  },
  {
    id: "turmeric", name: "Turmeric", ne: "बेसार", emoji: "🟠", category: "Spice",
    npk: [60, 50, 120], organic: "FYM 25 t/ha",
    durationDays: 210, season: "Pre-monsoon", plantWindow: "Chaitra–Baisakh (Apr–May)",
    spacing: "45 × 15 cm", seedRate: "2000 kg rhizome/ha", avgYieldKgHa: 20000,
    waterNeed: "1500 mm; drain before harvest",
    soil: "Sandy loam to clay loam, pH 5.5–7.5",
    nSplit: [50, 50, 0],
    diseases: ["Rhizome Rot", "Leaf Spot", "Leaf Blotch", "Shoot Borer"],
    stages: GENERIC_STAGES(210),
  },
  {
    id: "mustard", name: "Mustard / Rapeseed", ne: "तोरी", emoji: "🌼", category: "Oilseed",
    npk: [80, 40, 40], organic: "FYM 5 t/ha",
    durationDays: 120, season: "Winter", plantWindow: "Kartik–Mangsir (Oct–Dec)",
    spacing: "30 × 10 cm", seedRate: "5 kg/ha", avgYieldKgHa: 1200,
    waterNeed: "2 irrigations: rosette & pod development",
    soil: "Loam, pH 6.0–7.5",
    nSplit: [60, 40, 0],
    diseases: ["White Rust", "Aphids", "Alternaria Blight", "Powdery Mildew"],
    stages: GENERIC_STAGES(120),
  },
  {
    id: "lentil", name: "Lentil", ne: "मुसुरो", emoji: "🫘", category: "Pulse",
    npk: [20, 40, 20], organic: "No FYM needed — fixes nitrogen",
    durationDays: 120, season: "Winter", plantWindow: "Kartik (Oct–Nov)",
    spacing: "20 cm rows", seedRate: "30 kg/ha", avgYieldKgHa: 1000,
    waterNeed: "Mostly rainfed; 1 irrigation at flowering if dry",
    soil: "Loam to clay loam, pH 6.0–7.5",
    nSplit: [100, 0, 0],
    diseases: ["Lentil Rust", "Wilt", "Stemphylium Blight", "Pod Borer"],
    stages: GENERIC_STAGES(120),
  },
  {
    id: "soybean", name: "Soybean", ne: "भटमास", emoji: "🫛", category: "Pulse",
    npk: [40, 60, 30], organic: "Rhizobium seed treatment",
    durationDays: 110, season: "Monsoon", plantWindow: "Asar–Shrawan (Jun–Jul)",
    spacing: "45 × 5 cm", seedRate: "70 kg/ha", avgYieldKgHa: 1800,
    waterNeed: "Rainfed; critical at pod fill",
    soil: "Loam, pH 6.0–7.5",
    nSplit: [100, 0, 0],
    diseases: ["Yellow Mosaic Virus", "Rust", "Girdle Beetle", "Pod Borer"],
    stages: GENERIC_STAGES(110),
  },
  {
    id: "sugarcane", name: "Sugarcane", ne: "उखु", emoji: "🎋", category: "Industrial",
    npk: [200, 100, 150], organic: "FYM 25 t/ha + press mud",
    durationDays: 330, season: "Annual", plantWindow: "Falgun–Chaitra (Feb–Mar)",
    spacing: "90 × 30 cm", seedRate: "8000 kg setts/ha", avgYieldKgHa: 80000,
    waterNeed: "Very high — irrigation every 10 days in dry season",
    soil: "Deep clay loam, pH 6.5–7.5",
    nSplit: [40, 30, 30],
    diseases: ["Red Rot", "Wilt", "Top Borer", "Pyrilla"],
    stages: GENERIC_STAGES(330),
  },
  {
    id: "banana", name: "Banana", ne: "केरा", emoji: "🍌", category: "Fruit",
    npk: [200, 100, 400], organic: "FYM 20 kg/plant (rates per hectare shown)",
    durationDays: 365, season: "Perennial", plantWindow: "Ashar–Shrawan (Jun–Aug)",
    spacing: "2 × 2 m", seedRate: "2500 suckers/ha", avgYieldKgHa: 30000,
    waterNeed: "High — drip irrigation strongly recommended",
    soil: "Deep loam, pH 6.0–7.5, frost free",
    nSplit: [40, 30, 30],
    diseases: ["Panama Wilt", "Sigatoka Leaf Spot", "Banana Aphid", "Pseudostem Weevil"],
    stages: GENERIC_STAGES(365),
  },
  {
    id: "mango", name: "Mango", ne: "आँप", emoji: "🥭", category: "Fruit",
    npk: [500, 250, 250], organic: "FYM 50 kg/tree (per-hectare equivalent shown)",
    durationDays: 365, season: "Perennial orchard", plantWindow: "Shrawan–Bhadra (Jul–Sep)",
    spacing: "8 × 8 m", seedRate: "156 grafted plants/ha", avgYieldKgHa: 8000,
    waterNeed: "Irrigate at flowering & fruit set; withhold before flowering",
    soil: "Deep loam, pH 6.0–7.5",
    nSplit: [50, 25, 25],
    diseases: ["Powdery Mildew", "Anthracnose", "Mango Hopper", "Fruit Fly"],
    stages: GENERIC_STAGES(365),
  },
  {
    id: "apple", name: "Apple", ne: "स्याउ", emoji: "🍎", category: "Fruit",
    npk: [300, 150, 200], organic: "FYM 30 kg/tree",
    durationDays: 365, season: "Perennial orchard", plantWindow: "Falgun–Chaitra (Feb–Mar)",
    spacing: "4 × 4 m", seedRate: "625 plants/ha (high density)", avgYieldKgHa: 12000,
    waterNeed: "Critical at fruit development; mulch to conserve moisture",
    soil: "Well drained loam, pH 6.0–7.0, 1500–3000 m altitude",
    nSplit: [50, 25, 25],
    diseases: ["Apple Scab", "Powdery Mildew", "Codling Moth", "Woolly Aphid"],
    stages: GENERIC_STAGES(365),
  },
  {
    id: "tea", name: "Tea", ne: "चिया", emoji: "🍃", category: "Cash Crop",
    npk: [120, 60, 80], organic: "Compost 5 t/ha + mulch",
    durationDays: 365, season: "Perennial", plantWindow: "Ashar / Kartik (Jun or Nov)",
    spacing: "1 × 0.75 m", seedRate: "12000 plants/ha", avgYieldKgHa: 2500,
    waterNeed: "2000-2500 mm well distributed; shade essential",
    soil: "Acidic loam, pH 4.5–5.6, 1000–2200 m",
    nSplit: [40, 30, 30],
    diseases: ["Blister Blight", "Red Rust", "Tea Mosquito Bug", "Black Rot"],
    stages: GENERIC_STAGES(365),
  },
  {
    id: "coffee", name: "Coffee (Arabica)", ne: "कफी", emoji: "☕", category: "Cash Crop",
    npk: [100, 60, 80], organic: "Compost 5 kg/plant + shade trees",
    durationDays: 365, season: "Perennial", plantWindow: "Ashar–Shrawan (Jun–Aug)",
    spacing: "2 × 2 m", seedRate: "2500 plants/ha", avgYieldKgHa: 1000,
    waterNeed: "Irrigate at flowering; 1500-2500 mm annual",
    soil: "Deep acidic loam, pH 5.0–6.0, 800–1600 m",
    nSplit: [40, 30, 30],
    diseases: ["Coffee Leaf Rust", "Berry Borer", "Root Wilt", "Mealybug"],
    stages: GENERIC_STAGES(365),
  },
];

export const CROP_BY_ID: Record<string, CropInfo> = Object.fromEntries(
  CROPS.map(c => [c.id, c])
);

export const SOIL_TYPES = [
  { id: "sandy", label: "Sandy (बालुवा)", factor: 1.2, note: "Leaches nutrients fast — split doses more finely." },
  { id: "sandy-loam", label: "Sandy Loam (बालुवा दोमट)", factor: 1.0, note: "Ideal for most vegetables and pulses." },
  { id: "loam", label: "Loam (दोमट)", factor: 0.95, note: "Balanced texture — best all-round soil." },
  { id: "clay-loam", label: "Clay Loam (माटो दोमट)", factor: 0.9, note: "Retains nutrients well; watch drainage." },
  { id: "clay", label: "Clay (कालो माटो)", factor: 0.85, note: "Holds NPK strongly — reduce rate slightly." },
  { id: "silt", label: "Silty (पिँधो)", factor: 1.0, note: "River-bed soil, fertile but erosion prone." },
  { id: "peat", label: "Peaty (जैविक)", factor: 0.8, note: "High organic matter — cut nitrogen dose." },
];

/**
 * Convert Urea / DAP / MOP recommendations.
 * Urea = 46% N, DAP = 18% N + 46% P2O5, MOP = 60% K2O, SSP = 16% P2O5
 */
export function fertilizerQuantities(npk: [number, number, number], hectares: number) {
  const [n, p, k] = npk;
  const ha = Math.max(hectares, 0);
  const dap = (p / 0.46) * ha;              // DAP supplies all P
  const nFromDap = dap * 0.18;             // and part of N
  const urea = Math.max(((n * ha) - nFromDap) / 0.46, 0);
  const mop = (k / 0.60) * ha;
  return { urea, dap, mop, n, p, k, hectares: ha };
}
