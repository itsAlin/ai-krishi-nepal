import { useMemo, useState } from "react";
import { Calendar, Download, Sprout, Droplets, FlaskConical, Bug, Scissors, Leaf } from "lucide-react";
import { CROPS, type StageKind } from "../utils/cropData";
import { LAND_UNITS, unitLabel } from "../utils/landUnits";
import { cn } from "../utils/cn";

const KIND_META: Record<StageKind, { icon: React.ComponentType<{ className?: string }>; color: string; ring: string }> = {
  sow: { icon: Sprout, color: "bg-green-600", ring: "ring-green-200 dark:ring-green-900" },
  feed: { icon: FlaskConical, color: "bg-amber-500", ring: "ring-amber-200 dark:ring-amber-900" },
  water: { icon: Droplets, color: "bg-sky-500", ring: "ring-sky-200 dark:ring-sky-900" },
  protect: { icon: Bug, color: "bg-red-500", ring: "ring-red-200 dark:ring-red-900" },
  care: { icon: Leaf, color: "bg-emerald-500", ring: "ring-emerald-200 dark:ring-emerald-900" },
  harvest: { icon: Scissors, color: "bg-purple-600", ring: "ring-purple-200 dark:ring-purple-900" },
};

function addDays(base: Date, days: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

export default function CropCalendarGenerator() {
  const [cropId, setCropId] = useState("rice");
  const [startDate, setStartDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [area, setArea] = useState("4");
  const [unitId, setUnitId] = useState("ropani");

  const crop = CROPS.find(c => c.id === cropId)!;
  const a = parseFloat(area) || 0;

  const timeline = useMemo(() => {
    const base = new Date(startDate + "T00:00:00");
    return crop.stages.map((s, i) => {
      const date = addDays(base, s.day);
      const prev = i > 0 ? crop.stages[i - 1].day : 0;
      return { ...s, date, span: s.day - prev };
    });
  }, [cropId, startDate]);

  const harvestDate = timeline[timeline.length - 1]?.date;
  const totalDays = crop.durationDays;
  const today = new Date();

  return (
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      {/* Controls */}
      <div className="lg:col-span-2 space-y-5 lg:sticky lg:top-24">
        <div className="tool-panel p-5">
          <div className="flex items-center gap-2 mb-5">
            <Calendar className="w-4 h-4 text-purple-600" />
            <h3 className="display text-base font-bold">Calendar Setup</h3>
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
              <label className="tool-label">Sowing / Planting Date</label>
              <input type="date" className="tool-input" value={startDate} onChange={e => setStartDate(e.target.value)} />
            </div>

            <div>
              <label className="tool-label">Land Area (for input planning)</label>
              <div className="flex gap-2">
                <input type="number" min="0" step="0.01" className="tool-input flex-1" value={area} onChange={e => setArea(e.target.value)} />
                <select className="tool-select w-[45%]" value={unitId} onChange={e => setUnitId(e.target.value)}>
                  {LAND_UNITS.map(u => <option key={u.id} value={u.id}>{u.label}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Crop summary card */}
        <div className="rounded-xl p-5 bg-gradient-to-br from-purple-600 via-violet-700 to-indigo-800 text-white shadow-lg shadow-purple-900/20 relative overflow-hidden grow-in">
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <span className="text-5xl">{crop.emoji}</span>
            <h4 className="display text-xl font-bold mt-3">{crop.name}</h4>
            <p className="text-sm text-purple-200">{crop.ne} · {crop.category}</p>
            <dl className="mt-4 space-y-2 text-sm pt-4 border-t border-white/15">
              <Row label="Season" value={crop.season} />
              <Row label="Plant Window" value={crop.plantWindow} />
              <Row label="Duration" value={`${crop.durationDays} days`} />
              <Row label="Spacing" value={crop.spacing} />
              <Row label="Seed Rate" value={crop.seedRate} />
              <Row label="Expected Yield" value={`${Math.round(crop.avgYieldKgHa * (a / 4)).toLocaleString("en-IN")} kg`} />
            </dl>
          </div>
        </div>

        <button onClick={() => window.print()} className="btn-outline w-full justify-center flex items-center gap-2 text-sm py-2.5">
          <Download className="w-4 h-4" /> Print / Save Calendar
        </button>
      </div>

      {/* Timeline */}
      <div className="lg:col-span-3 space-y-4">
        <div className="tool-panel p-5 flex items-center justify-between">
          <div>
            <h3 className="display text-base font-bold">Full Crop Calendar</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {crop.name} · {totalDays} days · {a} {unitLabel(unitId).split(" (")[0]}
            </p>
          </div>
          {harvestDate && (
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Harvest</div>
              <div className="display text-sm font-bold text-purple-600 dark:text-purple-400">
                {harvestDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </div>
            </div>
          )}
        </div>

        <div className="relative pl-2">
          {/* vertical line */}
          <div className="absolute left-[26px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-green-400 via-amber-400 to-purple-500 rounded-full" />

          <div className="space-y-3">
            {timeline.map((s, i) => {
              const meta = KIND_META[s.kind];
              const Icon = meta.icon;
              const isPast = s.date < today;
              return (
                <div
                  key={i}
                  className="relative flex gap-4 grow-in"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className={cn(
                    "relative z-10 w-12 h-12 rounded-xl flex items-center justify-center ring-4 flex-shrink-0 shadow-sm",
                    meta.color, meta.ring,
                    isPast && "opacity-40"
                  )}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <div className={cn(
                    "flex-1 tool-panel p-4 transition-all hover:shadow-md",
                    isPast && "opacity-60"
                  )}>
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{s.name}</h4>
                        <p className="text-xs text-gray-400">{s.ne}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-xs font-bold text-gray-700 dark:text-gray-300">
                          {s.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                        </div>
                        <div className="text-[10px] text-gray-400">Day {s.day}</div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{s.task}</p>
                    {i > 0 && (
                      <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                        {s.span} days after previous step
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Disease watch */}
        <div className="tool-panel p-5">
          <h4 className="display text-sm font-bold mb-3 flex items-center gap-2">
            <Bug className="w-4 h-4 text-red-500" /> Disease Watchlist for {crop.name}
          </h4>
          <div className="flex flex-wrap gap-2">
            {crop.diseases.map(d => (
              <span key={d} className="text-xs px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 border border-red-100 dark:border-red-900/50">
                {d}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-3">Use the AI Crop Disease Detector to scan leaves as soon as you spot symptoms.</p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="text-purple-200 w-24 flex-shrink-0">{label}</dt>
      <dd className="font-medium flex-1">{value}</dd>
    </div>
  );
}
