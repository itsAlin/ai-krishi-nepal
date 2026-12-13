import { useMemo, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, ReferenceLine
} from "recharts";
import { TrendingUp, TrendingDown, Search, Calendar } from "lucide-react";
import { cn } from "../utils/cn";

interface CropPrice {
  crop: string; ne: string; emoji: string; category: string;
  price: number; unit: string; change: number;
  market: string; history: number[];
}

/** Base price + 30-day deterministic history generator */
function makeHistory(base: number, seed: number, vol = 0.12): number[] {
  const out: number[] = [];
  let s = seed || 1;
  let val = base * (0.85 + (s % 10) / 50);
  for (let i = 0; i < 30; i++) {
    s = Math.imul(s ^ (s >>> 15), 2246822507);
    const r = ((s >>> 0) / 4294967296 - 0.5);
    val = val * (1 + r * vol);
    out.push(Math.round(val));
  }
  // pin last value to base so trend is coherent
  out[29] = base;
  return out;
}

const RAW: Omit<CropPrice, "history">[] = [
  { crop: "Rice (Basmati)", ne: "बासमती धान", emoji: "🌾", category: "Cereal", price: 200, unit: "kg", change: 0, market: "Biratnagar" },
  { crop: "Rice (Sona Mansuli)", ne: "सोना मनसुली", emoji: "🌾", category: "Cereal", price: 110, unit: "kg", change: 5, market: "Nepalgunj" },
  { crop: "Maize", ne: "मकै", emoji: "🌽", category: "Cereal", price: 47, unit: "kg", change: 3, market: "Butwal" },
  { crop: "Wheat", ne: "गहुँ", emoji: "🌿", category: "Cereal", price: 65, unit: "kg", change: 0, market: "Nepalgunj" },
  { crop: "Finger Millet", ne: "कोदो", emoji: "🌾", category: "Cereal", price: 95, unit: "kg", change: 10, market: "Pokhara" },
  { crop: "Buckwheat", ne: "फापर", emoji: "🌾", category: "Cereal", price: 140, unit: "kg", change: 7, market: "Kathmandu" },
  { crop: "Lentil", ne: "मुसुरो", emoji: "🫘", category: "Pulse", price: 160, unit: "kg", change: 6, market: "Nepalgunj" },
  { crop: "Chickpea", ne: "चना", emoji: "🫘", category: "Pulse", price: 135, unit: "kg", change: -3, market: "Bhairahawa" },
  { crop: "Black Gram", ne: "मास", emoji: "🫘", category: "Pulse", price: 175, unit: "kg", change: 0, market: "Butwal" },
  { crop: "Soybean", ne: "भटमास", emoji: "🫛", category: "Pulse", price: 105, unit: "kg", change: 4, market: "Pokhara" },
  { crop: "Tomato", ne: "गोलभेडा", emoji: "🍅", category: "Vegetable", price: 52, unit: "kg", change: 8, market: "Kalimati" },
  { crop: "Potato (Red)", ne: "रातो आलु", emoji: "🥔", category: "Vegetable", price: 35, unit: "kg", change: -5, market: "Kalimati" },
  { crop: "Onion (Dry)", ne: "सुक्खा प्याज", emoji: "🧅", category: "Vegetable", price: 58, unit: "kg", change: 12, market: "Kalimati" },
  { crop: "Cauliflower", ne: "काउली", emoji: "🥦", category: "Vegetable", price: 42, unit: "kg", change: 15, market: "Pokhara" },
  { crop: "Cabbage", ne: "बन्दा", emoji: "🥬", category: "Vegetable", price: 30, unit: "kg", change: -3, market: "Kalimati" },
  { crop: "Brinjal", ne: "भन्टा", emoji: "🍆", category: "Vegetable", price: 42, unit: "kg", change: -2, market: "Kalimati" },
  { crop: "Green Chili", ne: "हरियो खुर्सानी", emoji: "🌶️", category: "Vegetable", price: 115, unit: "kg", change: 20, market: "Kalimati" },
  { crop: "Cucumber", ne: "काँक्रो", emoji: "🥒", category: "Vegetable", price: 37, unit: "kg", change: -8, market: "Kalimati" },
  { crop: "Pumpkin", ne: "फर्सी", emoji: "🎃", category: "Vegetable", price: 30, unit: "kg", change: 0, market: "Hetauda" },
  { crop: "Garlic", ne: "लसुन", emoji: "🧄", category: "Vegetable", price: 215, unit: "kg", change: 18, market: "Kalimati" },
  { crop: "Ginger", ne: "अदुवा", emoji: "🫚", category: "Spice", price: 100, unit: "kg", change: 0, market: "Hetauda" },
  { crop: "Turmeric", ne: "बेसार", emoji: "🟠", category: "Spice", price: 185, unit: "kg", change: 10, market: "Dhangadhi" },
  { crop: "Large Cardamom", ne: "अलैंची", emoji: "🟤", category: "Spice", price: 3600, unit: "kg", change: 30, market: "Birtamod" },
  { crop: "Banana", ne: "केरा", emoji: "🍌", category: "Fruit", price: 65, unit: "dozen", change: 0, market: "Kalimati" },
  { crop: "Mango (Malda)", ne: "मालदा आँप", emoji: "🥭", category: "Fruit", price: 220, unit: "kg", change: 25, market: "Sarlahi" },
  { crop: "Apple (Jumla)", ne: "जुम्ला स्याउ", emoji: "🍎", category: "Fruit", price: 300, unit: "kg", change: 20, market: "Nepalgunj" },
  { crop: "Orange", ne: "सुन्तला", emoji: "🍊", category: "Fruit", price: 110, unit: "kg", change: 12, market: "Sindhuli" },
  { crop: "Lemon / Lime", ne: "कागती", emoji: "🍋", category: "Fruit", price: 140, unit: "kg", change: 15, market: "Kalimati" },
  { crop: "Pomegranate", ne: "अनार", emoji: "🟤", category: "Fruit", price: 320, unit: "kg", change: 10, market: "Kalimati" },
  { crop: "Litchi", ne: "लिच्ची", emoji: "🔴", category: "Fruit", price: 200, unit: "kg", change: 22, market: "Biratnagar" },
  { crop: "Mustard Seed", ne: "तोरी", emoji: "🌼", category: "Oilseed", price: 130, unit: "kg", change: 4, market: "Bhairahawa" },
  { crop: "Tea (CTC)", ne: "चिया", emoji: "🍃", category: "Cash Crop", price: 450, unit: "kg", change: 0, market: "Ilam" },
  { crop: "Coffee (Green)", ne: "कफी", emoji: "☕", category: "Cash Crop", price: 1000, unit: "kg", change: 15, market: "Pokhara" },
  { crop: "Sugarcane", ne: "उखु", emoji: "🎋", category: "Industrial", price: 12, unit: "kg", change: 2, market: "Bhairahawa" },
  { crop: "Chicken (Live)", ne: "कुखुरा", emoji: "🐔", category: "Livestock", price: 415, unit: "kg", change: 5, market: "Kathmandu" },
  { crop: "Eggs", ne: "अण्डा", emoji: "🥚", category: "Livestock", price: 515, unit: "crate", change: 0, market: "Chitwan" },
  { crop: "Goat (Live)", ne: "बाख्रा/खसी", emoji: "🐐", category: "Livestock", price: 975, unit: "kg", change: 8, market: "Kalimati" },
  { crop: "Fish (Rahu)", ne: "माछा", emoji: "🐟", category: "Livestock", price: 425, unit: "kg", change: 6, market: "Chitwan" },
  { crop: "Honey", ne: "मह", emoji: "🍯", category: "Livestock", price: 1150, unit: "kg", change: 12, market: "Pokhara" },
];

export const ALL: CropPrice[] = RAW.map((c, i) => ({ ...c, history: makeHistory(c.price, (i + 1) * 7919, c.change > 15 ? 0.18 : 0.1) }));

const CATEGORIES = ["All", ...Array.from(new Set(ALL.map(c => c.category)))];
const MARKETS = ["All Markets", ...Array.from(new Set(ALL.map(c => c.market)))].sort();

export default function MarketDashboard() {
  const [category, setCategory] = useState("All");
  const [market, setMarket] = useState("All Markets");
  const [search, setSearch] = useState("");
  const [selectedCrop, setSelectedCrop] = useState(ALL[10]); // tomato

  const filtered = useMemo(() => ALL.filter(c =>
    (category === "All" || c.category === category) &&
    (market === "All Markets" || c.market === market) &&
    (c.crop.toLowerCase().includes(search.toLowerCase()) || c.ne.includes(search))
  ), [category, market, search]);

  const chartData = useMemo(() =>
    selectedCrop.history.map((p, i) => ({
      day: `${30 - i}d`,
      price: p,
      avg: Math.round(selectedCrop.history.reduce((s, v) => s + v, 0) / 30),
    })), [selectedCrop]);

  const gainers = [...ALL].sort((a, b) => b.change - a.change).slice(0, 5);
  const losers = [...ALL].sort((a, b) => a.change - b.change).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Top gainers / losers strip */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="tool-panel p-5">
          <h3 className="display text-sm font-bold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> Top Gainers (24h)
          </h3>
          <div className="space-y-2">
            {gainers.map(c => (
              <div key={c.crop} className="flex items-center gap-2 text-sm">
                <span className="text-lg">{c.emoji}</span>
                <span className="text-gray-700 dark:text-gray-300 flex-1 truncate">{c.crop}</span>
                <span className="font-semibold text-gray-900 dark:text-white tabular-nums">Rs {c.price.toLocaleString("en-IN")}</span>
                <span className="text-xs font-bold text-green-600 tabular-nums w-12 text-right">+{c.change}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="tool-panel p-5">
          <h3 className="display text-sm font-bold text-red-600 dark:text-red-400 mb-3 flex items-center gap-2">
            <TrendingDown className="w-4 h-4" /> Top Losers (24h)
          </h3>
          <div className="space-y-2">
            {losers.map(c => (
              <div key={c.crop} className="flex items-center gap-2 text-sm">
                <span className="text-lg">{c.emoji}</span>
                <span className="text-gray-700 dark:text-gray-300 flex-1 truncate">{c.crop}</span>
                <span className="font-semibold text-gray-900 dark:text-white tabular-nums">Rs {c.price.toLocaleString("en-IN")}</span>
                <span className={cn("text-xs font-bold tabular-nums w-12 text-right", c.change < 0 ? "text-red-600" : "text-gray-400")}>
                  {c.change > 0 ? "+" : ""}{c.change}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trend chart */}
      <div className="tool-panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{selectedCrop.emoji}</span>
            <div>
              <h3 className="display text-lg font-bold text-gray-900 dark:text-white">{selectedCrop.crop}</h3>
              <p className="text-xs text-gray-500">{selectedCrop.ne} · {selectedCrop.market} Market</p>
            </div>
          </div>
          <div className="text-right">
            <div className="display text-2xl font-extrabold text-gray-900 dark:text-white tabular-nums">
              Rs {selectedCrop.price.toLocaleString("en-IN")}
              <span className="text-sm font-medium text-gray-400">/{selectedCrop.unit}</span>
            </div>
            <div className={cn("text-sm font-bold tabular-nums flex items-center justify-end gap-1", selectedCrop.change > 0 ? "text-green-600" : selectedCrop.change < 0 ? "text-red-600" : "text-gray-400")}>
              {selectedCrop.change > 0 ? <TrendingUp className="w-4 h-4" /> : selectedCrop.change < 0 ? <TrendingDown className="w-4 h-4" /> : null}
              {selectedCrop.change > 0 ? "+" : ""}{selectedCrop.change}% today
            </div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
            <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="#9ca3af" interval={4} />
            <YAxis tick={{ fontSize: 10 }} stroke="#9ca3af" domain={["dataMin - 10", "dataMax + 10"]} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 12 }}
              formatter={(v) => [`Rs ${Number(v).toLocaleString("en-IN")}`, "Price"]}
            />
            <ReferenceLine y={chartData[0]?.avg} stroke="#f59e0b" strokeDasharray="5 5" label={{ value: "30d avg", fontSize: 10, fill: "#f59e0b" }} />
            <Line type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Category price bars */}
      <div className="tool-panel p-5">
        <h3 className="display text-sm font-bold mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-purple-600" /> Price Comparison — {category === "All" ? "All Categories" : category}
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={filtered.slice(0, 12).map(c => ({ name: c.emoji + " " + c.crop.split(" ")[0], price: c.price }))} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#9ca3af" />
            <YAxis tick={{ fontSize: 10 }} stroke="#9ca3af" />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 12 }} formatter={(v) => [`Rs ${Number(v).toLocaleString("en-IN")}`, "Price"]} />
            <Bar dataKey="price" fill="#16a34a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters + table */}
      <div className="tool-panel overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input className="tool-input pl-9" placeholder="Search crop in English or Nepali..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="tool-select sm:w-40" value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="tool-select sm:w-40" value={market} onChange={e => setMarket(e.target.value)}>
            {MARKETS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Crop</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Market</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Price</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Trend</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">30-Day</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
              {filtered.map(c => (
                <tr
                  key={c.crop}
                  onClick={() => setSelectedCrop(c)}
                  className={cn(
                    "cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/40",
                    selectedCrop.crop === c.crop && "bg-green-50/60 dark:bg-green-950/20"
                  )}
                >
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2 font-medium text-gray-900 dark:text-white">
                      <span className="text-lg">{c.emoji}</span>
                      <span>{c.crop}<span className="block text-[11px] text-gray-400 font-normal">{c.ne}</span></span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{c.market}</td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-900 dark:text-white tabular-nums">
                    Rs {c.price.toLocaleString("en-IN")}<span className="text-gray-400 font-normal text-xs">/{c.unit}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn("inline-flex items-center gap-1 font-semibold tabular-nums text-xs", c.change > 0 ? "text-green-600" : c.change < 0 ? "text-red-600" : "text-gray-400")}>
                      {c.change > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : c.change < 0 ? <TrendingDown className="w-3.5 h-3.5" /> : null}
                      {c.change > 0 ? "+" : ""}{c.change}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <svg width="80" height="28" className="mx-auto">
                      {(() => {
                        const min = Math.min(...c.history), max = Math.max(...c.history);
                        const span = max - min || 1;
                        const pts = c.history.map((v, i) => `${(i / 29) * 80},${28 - ((v - min) / span) * 26}`).join(" ");
                        const up = c.change >= 0;
                        return <polyline points={pts} fill="none" stroke={up ? "#16a34a" : "#dc2626"} strokeWidth="1.5" />;
                      })()}
                    </svg>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="p-10 text-center text-sm text-gray-400">No crops match your search.</div>
          )}
        </div>
      </div>
    </div>
  );
}
