import { useMemo, useState } from "react";
import { FlaskConical, Info, Download, Leaf } from "lucide-react";
import { CROPS, SOIL_TYPES, fertilizerQuantities } from "../utils/cropData";
import { LAND_UNITS, describeUnit, toHectares, npr } from "../utils/landUnits";

/** Indicative Nepal market rates (NPR per kg) */
const RATES = { urea: 25, dap: 70, mop: 50, npk20: 55 };

export default function FertilizerAdvisor() {
  const [cropId, setCropId] = useState("rice");
  const [soilId, setSoilId] = useState("loam");
  const [area, setArea] = useState("4");
  const [unitId, setUnitId] = useState("ropani");
  const [useNpkMix, setUseNpkMix] = useState(false);

  const crop = CROPS.find(c => c.id === cropId)!;
  const soil = SOIL_TYPES.find(s => s.id === soilId)!;

  const result = useMemo(() => {
    const a = parseFloat(area) || 0;
    const hectares = toHectares(a, unitId);
    const factor = soil.factor;
    const scaled: [number, number, number] = [
      crop.npk[0] * factor,
      crop.npk[1] * factor,
      crop.npk[2] * factor,
    ];
    const q = fertilizerQuantities(scaled, hectares);

    // NPK 20:20:20 alternative (single bag route many farmers prefer)
    const mix = hectares * Math.max(...scaled) * 5; // approx kg of 20:20:20
    const cost = useNpkMix
      ? mix * RATES.npk20
      : q.urea * RATES.urea + q.dap * RATES.dap + q.mop * RATES.mop;

    const [nb, n1, n2] = crop.nSplit;
    const splits = [
      { label: "Basal Dose", ne: "आधार मात्रा", when: "At planting / land prep", pct: nb, urea: (q.urea * nb) / 100, dap: q.dap, mop: q.mop },
      { label: "1st Top Dressing", ne: "पहिलो थप", when: `Day ${crop.stages.find(s => s.kind === "feed" && s.day > 0)?.day ?? Math.round(crop.durationDays * 0.3)}`, pct: n1, urea: (q.urea * n1) / 100, dap: 0, mop: 0 },
      { label: "2nd Top Dressing", ne: "दोस्रो थप", when: `Day ${crop.stages[2]?.day ?? Math.round(crop.durationDays * 0.6)}`, pct: n2, urea: (q.urea * n2) / 100, dap: 0, mop: 0 },
    ].filter(s => s.pct > 0);

    return { a, hectares, q, mix, cost, splits, scaled };
  }, [area, unitId, soilId, cropId, useNpkMix]);

  const maxNpk = Math.max(...result.scaled, 1);

  return (
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      {/* Inputs */}
      <div className="lg:col-span-2 space-y-5">
        <div className="tool-panel p-5">
          <div className="flex items-center gap-2 mb-5">
            <FlaskConical className="w-4 h-4 text-amber-600" />
            <h3 className="display text-base font-bold">Your Field Details</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="tool-label">Crop</label>
              <select className="tool-select" value={cropId} onChange={e => setCropId(e.target.value)}>
                {CROPS.map(c => (
                  <option key={c.id} value={c.id}>{c.emoji} {c.name} — {c.ne}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="tool-label">Soil Type</label>
              <select className="tool-select" value={soilId} onChange={e => setSoilId(e.target.value)}>
                {SOIL_TYPES.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="tool-label">Land Area (क्षेत्रफल)</label>
              <div className="flex gap-2">
                <input
                  type="number" min="0" step="0.01"
                  className="tool-input flex-1"
                  value={area}
                  onChange={e => setArea(e.target.value)}
                  placeholder="e.g. 4"
                />
                <select className="tool-select w-[45%]" value={unitId} onChange={e => setUnitId(e.target.value)}>
                  {LAND_UNITS.map(u => (
                    <option key={u.id} value={u.id}>{u.label} ({u.ne})</option>
                  ))}
                </select>
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5">{describeUnit(unitId)}</p>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-gray-600 dark:text-gray-400 cursor-pointer select-none pt-1">
              <input
                type="checkbox"
                checked={useNpkMix}
                onChange={e => setUseNpkMix(e.target.checked)}
                className="rounded border-gray-300 text-green-600 focus:ring-green-500"
              />
              Use NPK 20:20:20 mix instead of separate bags
            </label>
          </div>
        </div>

        <div className="tool-panel p-4 bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50">
          <div className="flex gap-2.5">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              <strong className="font-semibold">{soil.label}:</strong> {soil.note} Doses are adjusted by a
              {" "}<strong>{soil.factor}×</strong> factor for this soil type.
            </div>
          </div>
        </div>
      </div>

      {/* Live results */}
      <div className="lg:col-span-3 space-y-5">
        <div className="tool-panel p-5 grow-in">
          <div className="flex items-baseline justify-between mb-1">
            <h3 className="display text-base font-bold">Recommended Doses</h3>
            <span className="text-[11px] text-gray-400 tabular-nums">
              {result.hectares.toFixed(3)} ha · {result.a} {LAND_UNITS.find(u => u.id === unitId)?.label}
            </span>
          </div>
          <p className="text-xs text-gray-500 mb-5">
            {crop.emoji} {crop.name} ({crop.ne}) — {crop.npk.join(":")} kg/ha base rate
          </p>

          {/* NPK bars */}
          <div className="space-y-3 mb-5">
            {([["Nitrogen (N)", result.scaled[0], "bg-green-600"], ["Phosphorus (P₂O₅)", result.scaled[1], "bg-amber-500"], ["Potash (K₂O)", result.scaled[2], "bg-sky-500"]] as const).map(([label, val, color]) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">{label}</span>
                  <span className="tabular-nums font-semibold text-gray-900 dark:text-white">
                    {(val * result.hectares).toFixed(1)} kg total
                  </span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div
                    className={`h-full ${color} rounded-full transition-all duration-500 ease-out`}
                    style={{ width: `${(val / maxNpk) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bag quantities */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {useNpkMix ? (
              <>
                <Tile label="NPK 20:20:20" value={result.mix.toFixed(1)} unit="kg" accent="text-green-700 dark:text-green-400" />
                <Tile label="Est. Cost" value={npr(result.cost)} unit="" accent="text-gray-900 dark:text-white" />
                <Tile label="Organic" value={crop.organic.split(" ")[0]} unit="FYM" accent="text-amber-700 dark:text-amber-400" />
                <Tile label="Rate/ha" value={npr(result.cost / Math.max(result.hectares, 0.001))} unit="" accent="text-gray-700 dark:text-gray-300" />
              </>
            ) : (
              <>
                <Tile label="Urea" value={result.q.urea.toFixed(1)} unit="kg" accent="text-green-700 dark:text-green-400" />
                <Tile label="DAP" value={result.q.dap.toFixed(1)} unit="kg" accent="text-amber-700 dark:text-amber-400" />
                <Tile label="MOP" value={result.q.mop.toFixed(1)} unit="kg" accent="text-sky-700 dark:text-sky-400" />
                <Tile label="Est. Cost" value={npr(result.cost)} unit="" accent="text-gray-900 dark:text-white" />
              </>
            )}
          </div>
          <p className="text-[11px] text-gray-400 mt-2.5">
            Rates: Urea Rs {RATES.urea}/kg · DAP Rs {RATES.dap}/kg · MOP Rs {RATES.mop}/kg · NPK 20:20:20 Rs {RATES.npk20}/kg (indicative)
          </p>
        </div>

        {/* Split schedule */}
        <div className="tool-panel overflow-hidden grow-in">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <h3 className="display text-base font-bold">Application Schedule</h3>
            <p className="text-xs text-gray-500 mt-0.5">Split dosing reduces leaching and improves uptake</p>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {result.splits.map((s, i) => (
              <div key={i} className="px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{s.label}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 font-bold tabular-nums">
                        {s.pct}% N
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{s.ne} · {s.when}</p>
                  </div>
                  <div className="text-right text-xs tabular-nums flex-shrink-0 space-y-0.5">
                    {s.urea > 0 && <div><span className="text-green-600 font-semibold">{s.urea.toFixed(1)}</span> kg Urea</div>}
                    {s.dap > 0 && <div><span className="text-amber-600 font-semibold">{s.dap.toFixed(1)}</span> kg DAP</div>}
                    {s.mop > 0 && <div><span className="text-sky-600 font-semibold">{s.mop.toFixed(1)}</span> kg MOP</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agronomy notes */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="tool-panel p-5">
            <h4 className="display text-sm font-bold mb-3 flex items-center gap-2">
              <Leaf className="w-4 h-4 text-green-600" /> Field Notes
            </h4>
            <dl className="space-y-2 text-xs">
              {[["Organic", crop.organic], ["Soil", crop.soil], ["Spacing", crop.spacing], ["Water", crop.waterNeed], ["Duration", `${crop.durationDays} days`]].map(([k, v]) => (
                <div key={k} className="flex gap-2">
                  <dt className="text-gray-400 w-16 flex-shrink-0">{k}</dt>
                  <dd className="text-gray-700 dark:text-gray-300">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="tool-panel p-5">
            <h4 className="display text-sm font-bold mb-3">Watch For</h4>
            <ul className="space-y-1.5">
              {crop.diseases.slice(0, 5).map(d => (
                <li key={d} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                  <span className="w-1 h-1 rounded-full bg-red-500 flex-shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="btn-outline w-full justify-center flex items-center gap-2 text-sm py-2.5"
        >
          <Download className="w-4 h-4" /> Print / Save Fertilizer Plan
        </button>
      </div>
    </div>
  );
}

function Tile({ label, value, unit, accent }: { label: string; value: string; unit: string; accent: string }) {
  return (
    <div className="stat-tile">
      <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">{label}</div>
      <div className={`display text-lg font-bold tabular-nums ${accent}`}>{value}</div>
      {unit && <div className="text-[10px] text-gray-400">{unit}</div>}
    </div>
  );
}
