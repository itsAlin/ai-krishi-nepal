import { useMemo, useState } from "react";
import { Calculator, TrendingUp, TrendingDown, Scale, Download, Coins, Wheat } from "lucide-react";
import { CROPS } from "../utils/cropData";
import { LAND_UNITS, describeUnit, toHectares, unitLabel, npr } from "../utils/landUnits";
import { cn } from "../utils/cn";

/** Indicative farm-gate prices (NPR per kg) used to pre-fill the market price. */
const MARKET_HINT: Record<string, number> = {
  rice: 42, maize: 45, wheat: 38, potato: 28, tomato: 50, onion: 45, cauliflower: 42,
  cabbage: 30, chili: 110, cucumber: 38, ginger: 100, cardamom: 3200, turmeric: 180,
  mustard: 130, lentil: 160, soybean: 105, sugarcane: 12, banana: 55, mango: 120,
  apple: 280, tea: 90, coffee: 950,
};

const LABOR_WAGE = 900; // NPR per person-day (2026 rural average)

const COST_ROWS = [
  { key: "seed", label: "Seed / Seedling", ne: "बीउ / बिरुवा", icon: "🌱" },
  { key: "fertilizer", label: "Fertilizer & Manure", ne: "मल र गोबर मल", icon: "🧪" },
  { key: "pesticide", label: "Pesticide / Fungicide", ne: "विषादी", icon: "🛡️" },
  { key: "irrigation", label: "Irrigation & Fuel", ne: "सिँचाइ", icon: "💧" },
  { key: "land", label: "Land Rent / Lease", ne: "जग्गा भाडा", icon: "🏞️" },
  { key: "transport", label: "Transport & Packaging", ne: "ढुवानी", icon: "🚚" },
  { key: "other", label: "Other / Miscellaneous", ne: "अन्य", icon: "📦" },
] as const;

export default function ProfitCalculator() {
  const [cropId, setCropId] = useState("tomato");
  const [area, setArea] = useState("10");
  const [unitId, setUnitId] = useState("ropani");
  const [yieldQty, setYieldQty] = useState("3000");
  const [sellPrice, setSellPrice] = useState("50");
  const [laborDays, setLaborDays] = useState("60");
  const [wage, setWage] = useState(String(LABOR_WAGE));

  const [costs, setCosts] = useState<Record<string, string>>({
    seed: "12000", fertilizer: "28000", pesticide: "15000",
    irrigation: "9000", land: "25000", transport: "12000", other: "6000",
  });

  const crop = CROPS.find(c => c.id === cropId)!;

  const r = useMemo(() => {
    const a = parseFloat(area) || 0;
    const hectares = toHectares(a, unitId);
    const y = parseFloat(yieldQty) || 0;
    const price = parseFloat(sellPrice) || 0;
    const labor = (parseFloat(laborDays) || 0) * (parseFloat(wage) || 0);
    const misc = COST_ROWS.reduce((s, row) => s + (parseFloat(costs[row.key]) || 0), 0);
    const totalCost = labor + misc;
    const revenue = y * price;
    const profit = revenue - totalCost;
    const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0;
    const cop = y > 0 ? totalCost / y : 0;             // cost of production per kg
    const breakeven = y > 0 ? totalCost / y : 0;
    const profitPerUnit = a > 0 ? profit / a : 0;
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
    return { a, hectares, y, price, labor, misc, totalCost, revenue, profit, roi, cop, breakeven, profitPerUnit, margin };
  }, [area, unitId, yieldQty, sellPrice, laborDays, wage, costs]);

  const costParts = [
    { label: "Labour", value: r.labor, color: "bg-indigo-500" },
    ...COST_ROWS.map(row => ({
      label: row.label.split(" ")[0],
      value: parseFloat(costs[row.key]) || 0,
      color: ["bg-green-500", "bg-amber-500", "bg-red-500", "bg-sky-500", "bg-purple-500", "bg-orange-500", "bg-gray-500"][COST_ROWS.indexOf(row)],
    })),
  ].filter(p => p.value > 0);

  const totalParts = costParts.reduce((s, p) => s + p.value, 0) || 1;
  const ranked = [...costParts].sort((a, b) => b.value - a.value);
  const topCost = ranked[0];
  const profitable = r.profit >= 0;

  return (
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      {/* Inputs */}
      <div className="lg:col-span-2 space-y-5">
        <div className="tool-panel p-5">
          <div className="flex items-center gap-2 mb-5">
            <Calculator className="w-4 h-4 text-green-600" />
            <h3 className="display text-base font-bold">Farm Inputs</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="tool-label">Crop</label>
              <select
                className="tool-select" value={cropId}
                onChange={e => {
                  setCropId(e.target.value);
                  setSellPrice(String(MARKET_HINT[e.target.value] ?? 50));
                }}
              >
                {CROPS.map(c => (
                  <option key={c.id} value={c.id}>{c.emoji} {c.name} — {c.ne}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="tool-label">Land Area</label>
              <div className="flex gap-2">
                <input type="number" min="0" step="0.01" className="tool-input flex-1" value={area} onChange={e => setArea(e.target.value)} />
                <select className="tool-select w-[45%]" value={unitId} onChange={e => setUnitId(e.target.value)}>
                  {LAND_UNITS.map(u => <option key={u.id} value={u.id}>{u.label}</option>)}
                </select>
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5">{describeUnit(unitId)}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="tool-label">Total Yield (kg)</label>
                <input type="number" min="0" className="tool-input" value={yieldQty} onChange={e => setYieldQty(e.target.value)} />
              </div>
              <div>
                <label className="tool-label">Sell Price (Rs/kg)</label>
                <input type="number" min="0" className="tool-input" value={sellPrice} onChange={e => setSellPrice(e.target.value)} />
              </div>
            </div>
            <p className="text-[11px] text-gray-400 -mt-2">
              Typical yield for {crop.name}: {(crop.avgYieldKgHa * r.hectares).toLocaleString("en-IN", { maximumFractionDigits: 0 })} kg on {r.a} {unitLabel(unitId)}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="tool-label">Labour Days</label>
                <input type="number" min="0" className="tool-input" value={laborDays} onChange={e => setLaborDays(e.target.value)} />
              </div>
              <div>
                <label className="tool-label">Wage / Day (Rs)</label>
                <input type="number" min="0" className="tool-input" value={wage} onChange={e => setWage(e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        <div className="tool-panel p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="display text-base font-bold flex items-center gap-2">
              <Coins className="w-4 h-4 text-amber-600" /> Other Expenses
            </h3>
            <span className="text-xs font-bold tabular-nums text-gray-900 dark:text-white">{npr(r.misc)}</span>
          </div>
          <div className="space-y-3">
            {COST_ROWS.map(row => (
              <div key={row.key}>
                <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1.5">
                  <span>{row.icon}</span> {row.label} <span className="text-gray-300 dark:text-gray-600">· {row.ne}</span>
                </label>
                <input
                  type="number" min="0" className="tool-input tabular-nums"
                  value={costs[row.key]}
                  onChange={e => setCosts(p => ({ ...p, [row.key]: e.target.value }))}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-3 space-y-5">
        {/* Headline profit */}
        <div className={cn(
          "rounded-xl p-6 text-white relative overflow-hidden shadow-lg grow-in",
          profitable
            ? "bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 shadow-green-900/20"
            : "bg-gradient-to-br from-red-600 via-rose-600 to-red-800 shadow-red-900/20"
        )}>
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              {profitable ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/70">
                {profitable ? "Net Profit" : "Net Loss"}
              </span>
            </div>
            <p className="display text-5xl sm:text-6xl font-extrabold leading-none tabular-nums">
              {npr(Math.abs(r.profit))}
            </p>
            <p className="text-sm text-white/75 mt-3">
              on {r.a} {unitLabel(unitId)} of {crop.name} · {npr(Math.abs(r.profitPerUnit))} per {LAND_UNITS.find(u => u.id === unitId)?.label.toLowerCase()}
            </p>

            <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/15">
              <HeadStat label="Revenue" value={npr(r.revenue)} />
              <HeadStat label="Total Cost" value={npr(r.totalCost)} />
              <HeadStat label="ROI" value={`${r.roi >= 0 ? "+" : ""}${r.roi.toFixed(1)}%`} />
            </div>
          </div>
        </div>

        {/* Unit economics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <SmallStat label="Cost of Production" value={`${npr(r.cop)}/kg`} hint="per kg grown" />
          <SmallStat label="Break-even Price" value={`${npr(r.breakeven)}/kg`} hint="sell above this" />
          <SmallStat label="Profit Margin" value={`${r.margin.toFixed(1)}%`} hint="of revenue" />
          <SmallStat label="Cost / Hectare" value={npr(r.hectares > 0 ? r.totalCost / r.hectares : 0)} hint={`${r.hectares.toFixed(3)} ha`} />
        </div>

        {/* Cost breakdown */}
        <div className="tool-panel p-5">
          <div className="flex items-center gap-2 mb-4">
            <Scale className="w-4 h-4 text-purple-600" />
            <h3 className="display text-base font-bold">Where Your Money Goes</h3>
          </div>

          <div className="flex h-3 rounded-full overflow-hidden mb-4 bg-gray-100 dark:bg-gray-800">
            {costParts.map((p, i) => (
              <div
                key={i}
                className={cn(p.color, "h-full transition-all duration-500 ease-out")}
                style={{ width: `${(p.value / totalParts) * 100}%` }}
                title={`${p.label}: ${npr(p.value)}`}
              />
            ))}
          </div>

          <div className="space-y-2">
            {ranked.map((p, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className={cn("w-2.5 h-2.5 rounded-sm flex-shrink-0", p.color)} />
                <span className="text-gray-600 dark:text-gray-400 flex-1 truncate">{p.label}</span>
                <span className="text-xs text-gray-400 tabular-nums w-12 text-right">{((p.value / totalParts) * 100).toFixed(0)}%</span>
                <span className="font-semibold text-gray-900 dark:text-white tabular-nums w-24 text-right">{npr(p.value)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Verdict */}
        <div className={cn(
          "rounded-xl border-l-4 p-4",
          profitable ? "border-green-500 bg-green-50 dark:bg-green-950/30" : "border-red-500 bg-red-50 dark:bg-red-950/30"
        )}>
          <h4 className={cn("text-sm font-bold flex items-center gap-2", profitable ? "text-green-800 dark:text-green-300" : "text-red-800 dark:text-red-300")}>
            <Wheat className="w-4 h-4" /> {profitable ? "This crop is profitable" : "This crop is running at a loss"}
          </h4>
          <ul className="mt-2 space-y-1.5 text-xs text-gray-700 dark:text-gray-300">
            {profitable ? (
              <>
                <li>• You earn <strong>{npr(r.profit)}</strong> after covering <strong>{npr(r.totalCost)}</strong> in costs.</li>
                <li>• Your break-even price is <strong>{npr(r.breakeven)}/kg</strong> — never sell below this.</li>
                {r.roi > 60 && <li>• ROI above 60% is excellent. Consider expanding area next season.</li>}
                {topCost && <li>• Largest cost is <strong>{topCost.label}</strong> at {((topCost.value / totalParts) * 100).toFixed(0)}% — target it for savings.</li>}
              </>
            ) : (
              <>
                <li>• Raise your selling price to at least <strong>{npr(r.breakeven)}/kg</strong>, or sell at a better market.</li>
                <li>• Check the Market Price Dashboard — prices vary 20-40% between districts.</li>
                <li>• Labour is <strong>{npr(r.labor)}</strong> ({((r.labor / totalParts) * 100).toFixed(0)}% of cost). Consider shared labour groups.</li>
              </>
            )}
          </ul>
        </div>

        <button onClick={() => window.print()} className="btn-outline w-full justify-center flex items-center gap-2 text-sm py-2.5">
          <Download className="w-4 h-4" /> Print Profit Report
        </button>
      </div>
    </div>
  );
}

function HeadStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">{label}</div>
      <div className="display text-lg font-bold tabular-nums">{value}</div>
    </div>
  );
}

function SmallStat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="stat-tile">
      <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">{label}</div>
      <div className="display text-base font-bold text-gray-900 dark:text-white tabular-nums">{value}</div>
      <div className="text-[10px] text-gray-400">{hint}</div>
    </div>
  );
}
