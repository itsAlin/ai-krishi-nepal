import { useMemo, useState } from "react";
import { CloudSun, Droplets, AlertTriangle, Wind, Thermometer, Sunrise, Sunset, Sprout } from "lucide-react";
import { CROPS } from "../utils/cropData";
import { cn } from "../utils/cn";

const DISTRICTS: { id: string; name: string; zone: "Terai" | "Hill" | "Mountain"; elev: number }[] = [
  { id: "kathmandu", name: "Kathmandu", zone: "Hill", elev: 1400 },
  { id: "lalitpur", name: "Lalitpur", zone: "Hill", elev: 1500 },
  { id: "bhaktapur", name: "Bhaktapur", zone: "Hill", elev: 1350 },
  { id: "kavre", name: "Kavrepalanchok", zone: "Hill", elev: 1600 },
  { id: "chitwan", name: "Chitwan", zone: "Terai", elev: 208 },
  { id: "makwanpur", name: "Makwanpur", zone: "Hill", elev: 900 },
  { id: "pokhara", name: "Kaski (Pokhara)", zone: "Hill", elev: 827 },
  { id: "syangja", name: "Syangja", zone: "Hill", elev: 1100 },
  { id: "gorkha", name: "Gorkha", zone: "Hill", elev: 1200 },
  { id: "morang", name: "Morang", zone: "Terai", elev: 120 },
  { id: "sunsari", name: "Sunsari", zone: "Terai", elev: 140 },
  { id: "jhapa", name: "Jhapa", zone: "Terai", elev: 90 },
  { id: "ilam", name: "Ilam", zone: "Hill", elev: 1300 },
  { id: "saptari", name: "Saptari", zone: "Terai", elev: 100 },
  { id: "sarlahi", name: "Sarlahi", zone: "Terai", elev: 110 },
  { id: "bara", name: "Bara", zone: "Terai", elev: 95 },
  { id: "rupandehi", name: "Rupandehi", zone: "Terai", elev: 100 },
  { id: "kapilvastu", name: "Kapilvastu", zone: "Terai", elev: 130 },
  { id: "banke", name: "Banke", zone: "Terai", elev: 150 },
  { id: "kailali", name: "Kailali", zone: "Terai", elev: 180 },
  { id: "kanchanpur", name: "Kanchanpur", zone: "Terai", elev: 175 },
  { id: "dang", name: "Dang", zone: "Hill", elev: 640 },
  { id: "surkhet", name: "Surkhet", zone: "Hill", elev: 750 },
  { id: "dailekh", name: "Dailekh", zone: "Hill", elev: 1300 },
  { id: "jumla", name: "Jumla", zone: "Mountain", elev: 2350 },
  { id: "mustang", name: "Mustang", zone: "Mountain", elev: 3000 },
  { id: "dolpa", name: "Dolpa", zone: "Mountain", elev: 2900 },
  { id: "sindhupalchok", name: "Sindhupalchok", zone: "Hill", elev: 1500 },
  { id: "dhankuta", name: "Dhankuta", zone: "Hill", elev: 1200 },
  { id: "taplejung", name: "Taplejung", zone: "Mountain", elev: 1700 },
];

/** Stable string hash so a district always returns the same "forecast" run. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}
function rng(seed: number) {
  let s = seed || 1;
  return () => { s = Math.imul(s ^ (s >>> 15), 2246822507); s = Math.imul(s ^ (s >>> 13), 3266489909); return ((s ^= s >>> 16) >>> 0) / 4294967296; };
}

type Cond = "sunny" | "cloudy" | "rain" | "storm" | "fog" | "hail";
const COND_META: Record<Cond, { label: string; ne: string; icon: string }> = {
  sunny: { label: "Clear", ne: "सफा मौसम", icon: "☀️" },
  cloudy: { label: "Partly Cloudy", ne: "आंशिक बादल", icon: "⛅" },
  rain: { label: "Rain", ne: "पानी", icon: "🌧️" },
  storm: { label: "Thunderstorm", ne: "हुरी-चट्याङ", icon: "⛈️" },
  fog: { label: "Fog / Haze", ne: "कुहिरो", icon: "🌫️" },
  hail: { label: "Hail", ne: "असिना", icon: "🌨️" },
};

interface Day {
  date: string; weekday: string; cond: Cond; tmax: number; tmin: number;
  rain: number; humidity: number; wind: number;
}

export default function WeatherAdvisor() {
  const [districtId, setDistrictId] = useState("kathmandu");
  const [cropId, setCropId] = useState("rice");

  const district = DISTRICTS.find(d => d.id === districtId)!;
  const crop = CROPS.find(c => c.id === cropId)!;
  const month = new Date().getMonth(); // 0-11

  const { days, alerts, irrigation, advice, today } = useMemo(() => {
    const rnd = rng(hash(district.id + "-" + month + "-" + crop.id));
    const base = 30 - district.elev / 150;               // elevation lapse
    const seasonAdj = 8 * Math.cos(((month - 5) / 12) * Math.PI * 2); // warmest ~June
    const tmaxBase = base + seasonAdj;

    const isMonsoon = month >= 5 && month <= 8;   // Jun-Sep
    const isWinter = month === 10 || month === 11 || month === 0;
    const preMonsoon = month === 3 || month === 4;

    const out: Day[] = [];
    const start = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const r = rnd();
      let cond: Cond = "sunny";
      const rainProb = Math.round(
        (isMonsoon ? 55 + r * 40 : preMonsoon ? 30 + r * 40 : isWinter ? r * 15 : 10 + r * 30)
      );
      if (rainProb > 78) cond = isMonsoon ? "storm" : "rain";
      else if (rainProb > 45) cond = "rain";
      else if (rainProb > 22) cond = "cloudy";
      else if (isWinter && district.elev > 1000 && r < 0.4) cond = "fog";
      else if (preMonsoon && r > 0.88) cond = "hail";

      const tmax = Math.round((tmaxBase + (r - 0.5) * 5 - (cond === "rain" || cond === "storm" ? 3 : 0)) * 10) / 10;
      const tmin = Math.round((tmax - 8 - district.elev / 400 - (cond === "fog" ? 2 : 0)) * 10) / 10;
      out.push({
        date: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
        weekday: d.toLocaleDateString("en-GB", { weekday: "short" }),
        cond, tmax, tmin,
        rain: rainProb,
        humidity: Math.round(isMonsoon ? 75 + r * 20 : 40 + r * 30),
        wind: Math.round(5 + r * (cond === "storm" ? 35 : 15)),
      });
    }

    // Alerts
    const alertList: { level: "warning" | "watch" | "info"; title: string; body: string }[] = [];
    if (isWinter && district.zone !== "Terai" && out.some(d => d.tmin <= 4)) {
      alertList.push({ level: "warning", title: "Frost Risk", body: `Minimum temperatures near 3-4°C expected in ${district.name}. Mulch seedlings, irrigate lightly in the evening, and avoid transplanting.` });
    }
    if (preMonsoon && out.some(d => d.cond === "hail")) {
      alertList.push({ level: "warning", title: "Hailstorm Watch", body: "Pre-monsoon thunderstorms may bring hail. Harvest mature vegetables early and protect nursery beds with nets." });
    }
    if (isMonsoon && out.filter(d => d.rain > 70).length >= 3) {
      alertList.push({ level: "warning", title: "Heavy Rainfall / Landslide Risk", body: "Prolonged heavy rain expected. Clear field drainage channels, do not spray chemicals, and monitor hill terraces for erosion." });
    }
    if (!isMonsoon && out.every(d => d.rain < 25) && district.zone === "Terai" && tmaxBase > 33) {
      alertList.push({ level: "watch", title: "Heatwave & Dry Spell", body: `Temperatures above 35°C with no rain. Irrigate early morning or evening to reduce evaporation loss.` });
    }
    if (out.some(d => d.wind > 30)) {
      alertList.push({ level: "watch", title: "Strong Winds", body: "Wind gusts above 30 km/h. Stake tomato and banana plants; avoid foliar spraying." });
    }
    if (alertList.length === 0) {
      alertList.push({ level: "info", title: "Favourable Conditions", body: "No severe weather expected this week in " + district.name + ". Good window for spraying, transplanting and harvesting." });
    }

    // Irrigation decision
    const dryDays = out.filter(d => d.rain < 40).length;
    const wetDays = out.filter(d => d.rain >= 60).length;
    let irrigation: { need: "none" | "light" | "moderate" | "heavy"; when: string; note: string };
    if (wetDays >= 4) {
      irrigation = { need: "none", when: "Skip irrigation", note: "Rainfall is sufficient this week. Focus on drainage instead — avoid waterlogging." };
    } else if (dryDays >= 6) {
      irrigation = { need: "heavy", when: "Early morning, 2 sessions", note: `No meaningful rain forecast. Irrigate ${district.zone === "Terai" ? "on Monday and Thursday" : "twice this week"} at 25-30 mm per session.` };
    } else if (dryDays >= 4) {
      irrigation = { need: "moderate", when: "Early morning, 1 session", note: "One irrigation session this week, preferably before sunrise to cut evaporation loss." };
    } else {
      irrigation = { need: "light", when: "As needed / spot irrigation", note: "Mostly rain-fed. Spot-irrigate nurseries and newly transplanted seedlings only." };
    }

    // Crop advice for this month
    const adviceList: string[] = [];
    const m = month;
    if (crop.id === "rice") {
      if (m >= 4 && m <= 6) adviceList.push("Nursery sowing window — prepare raised beds and treat seed with carbendazim.");
      if (m === 6 || m === 7) adviceList.push("Peak transplanting period. Maintain 5 cm standing water and apply basal DAP before puddling.");
      if (m === 8 || m === 9) adviceList.push("Panicle stage: apply top-dress urea and scout daily for rice blast.");
      if (m === 10) adviceList.push("Grain filling — drain the field now for uniform ripening.");
      if (m === 11 || m === 0) adviceList.push("Harvest and thresh; dry grain to 14% moisture before storage.");
    }
    if (crop.id === "wheat" || crop.id === "mustard" || crop.id === "lentil") {
      if (m === 9 || m === 10) adviceList.push("Ideal sowing window for winter crops — apply basal DAP and sow at recommended depth.");
      if (m === 11 || m === 0 || m === 1) adviceList.push("Apply crown-root-stage irrigation; watch for rust and aphids in cool humid spells.");
      if (m === 2 || m === 3) adviceList.push("Grain filling stage — protect from terminal heat by irrigating at flowering.");
    }
    if (["tomato", "cauliflower", "cabbage", "chili", "onion", "potato"].includes(crop.id)) {
      if (isMonsoon) adviceList.push("Monsoon: grow under plastic tunnels to prevent blight and fruit cracking.");
      if (isWinter) adviceList.push("Winter frost protection: use straw mulch and irrigation in the evening.");
      if (preMonsoon) adviceList.push("Excellent transplanting window — soil moisture is rising and temperatures moderate.");
    }
    if (crop.id === "ginger" || crop.id === "turmeric" || crop.id === "cardamom") {
      if (m >= 1 && m <= 3) adviceList.push("Planting window for rhizomes — treat seed rhizome before sowing.");
      if (isMonsoon) adviceList.push("Monitor closely for rhizome rot; improve drainage immediately after heavy rain.");
    }
    if (crop.id === "tea" || crop.id === "coffee") {
      if (m >= 2 && m <= 6) adviceList.push("Active flush period — pluck at 2-3 leaf intervals and maintain shade cover.");
      if (isWinter) adviceList.push("Reduce plucking; mulch the base to conserve moisture through the dry season.");
    }
    if (adviceList.length === 0) {
      adviceList.push(`${crop.name} is currently in its ${crop.season.toLowerCase()} cycle for ${district.name}. Follow the ${crop.plantWindow.split("(")[0].trim()} planting window and keep soil moisture consistent.`);
      adviceList.push(`Watch for ${crop.diseases.slice(0, 2).join(" and ")} — high humidity raises risk significantly.`);
    }
    adviceList.push(`${district.zone} zone at ${district.elev.toLocaleString()} m elevation: temperatures run roughly ${Math.round(6 - district.elev / 400)}°C ${district.elev > 1000 ? "cooler" : "warmer"} than the national average.`);

    return { days: out, alerts: alertList, irrigation, advice: adviceList, today: out[0] };
  }, [district, crop, month]);

  const tempRange = days.map(d => d.tmax);
  const maxT = Math.max(...tempRange);
  const minT = Math.min(...days.map(d => d.tmin));

  return (
    <div className="grid lg:grid-cols-3 gap-6 items-start">
      {/* Controls + today */}
      <div className="space-y-5">
        <div className="tool-panel p-5">
          <div className="flex items-center gap-2 mb-4">
            <CloudSun className="w-4 h-4 text-sky-600" />
            <h3 className="display text-base font-bold">Location & Crop</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="tool-label">District</label>
              <select className="tool-select" value={districtId} onChange={e => setDistrictId(e.target.value)}>
                {DISTRICTS.map(d => (
                  <option key={d.id} value={d.id}>{d.name} · {d.zone} · {d.elev} m</option>
                ))}
              </select>
            </div>
            <div>
              <label className="tool-label">Crop for Advice</label>
              <select className="tool-select" value={cropId} onChange={e => setCropId(e.target.value)}>
                {CROPS.map(c => (
                  <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Today card */}
        <div className="rounded-xl p-5 text-white bg-gradient-to-br from-sky-600 via-sky-700 to-indigo-800 shadow-lg shadow-sky-900/20 relative overflow-hidden grow-in">
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-sky-200 font-medium">Today · {district.name}</p>
                <p className="display text-5xl font-extrabold leading-none mt-1 tabular-nums">{Math.round(today.tmax)}°</p>
              </div>
              <span className="text-5xl">{COND_META[today.cond].icon}</span>
            </div>
            <p className="text-sm font-semibold">{COND_META[today.cond].label}</p>
            <p className="text-xs text-sky-200">{COND_META[today.cond].ne}</p>

            <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-white/15">
              <Metric icon={Thermometer} label="Low" value={`${Math.round(today.tmin)}°`} />
              <Metric icon={Droplets} label="Rain" value={`${today.rain}%`} />
              <Metric icon={Wind} label="Wind" value={`${today.wind}`} />
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <Metric icon={Sunrise} label="Humidity" value={`${today.humidity}%`} />
              <Metric icon={Sunset} label="Sunrise" value="5:48 AM" />
            </div>
          </div>
        </div>
      </div>

      {/* 7-day + alerts */}
      <div className="lg:col-span-2 space-y-5">
        {/* Temperature chart */}
        <div className="tool-panel p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="display text-base font-bold">7-Day Forecast</h3>
            <span className="text-[11px] text-gray-400 tabular-nums">High {Math.round(maxT)}° / Low {Math.round(minT)}°</span>
          </div>

          {/* SVG temperature ribbon */}
          <div className="relative h-24 mb-4">
            <svg viewBox="0 0 700 100" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="tfill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {(() => {
                const span = maxT - minT || 1;
                const px = (i: number) => (i / 6) * 700;
                const py = (t: number) => 90 - ((t - minT) / span) * 78;
                const hi = days.map((d, i) => `${i === 0 ? "M" : "L"}${px(i)},${py(d.tmax)}`).join(" ");
                const area = `${hi} L700,100 L0,100 Z`;
                return (
                  <>
                    <path d={area} fill="url(#tfill)" />
                    <path d={hi} fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                      d={days.map((d, i) => `${i === 0 ? "M" : "L"}${px(i)},${py(d.tmin)}`).join(" ")}
                      fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 5" strokeLinecap="round"
                    />
                    {days.map((d, i) => <circle key={i} cx={px(i)} cy={py(d.tmax)} r="4.5" fill="#fff" stroke="#0ea5e9" strokeWidth="2.5" />)}
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {days.map((d, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-lg border p-2 text-center transition-all hover:-translate-y-0.5 hover:shadow-md",
                  i === 0
                    ? "border-sky-300 dark:border-sky-700 bg-sky-50 dark:bg-sky-950/40"
                    : "border-gray-100 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-950/40"
                )}
              >
                <div className="text-[10px] font-semibold text-gray-500 uppercase">{i === 0 ? "Today" : d.weekday}</div>
                <div className="text-xl my-1">{COND_META[d.cond].icon}</div>
                <div className="text-xs font-bold text-gray-900 dark:text-white tabular-nums">{Math.round(d.tmax)}°</div>
                <div className="text-[10px] text-gray-400 tabular-nums">{Math.round(d.tmin)}°</div>
                <div className="text-[10px] text-sky-600 dark:text-sky-400 font-semibold mt-0.5 tabular-nums">{d.rain}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="space-y-2.5">
          {alerts.map((a, i) => (
            <div
              key={i}
              className={cn(
                "rounded-lg border-l-4 p-4 flex gap-3 grow-in",
                a.level === "warning" && "border-red-500 bg-red-50 dark:bg-red-950/30",
                a.level === "watch" && "border-amber-500 bg-amber-50 dark:bg-amber-950/30",
                a.level === "info" && "border-green-500 bg-green-50 dark:bg-green-950/30",
              )}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <AlertTriangle className={cn("w-4 h-4 flex-shrink-0 mt-0.5", a.level === "warning" ? "text-red-600" : a.level === "watch" ? "text-amber-600" : "text-green-600")} />
              <div>
                <h4 className={cn("text-sm font-bold", a.level === "warning" ? "text-red-800 dark:text-red-300" : a.level === "watch" ? "text-amber-800 dark:text-amber-300" : "text-green-800 dark:text-green-300")}>
                  {a.title}
                </h4>
                <p className="text-xs text-gray-700 dark:text-gray-300 mt-0.5 leading-relaxed">{a.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Irrigation */}
        <div className="tool-panel p-5">
          <div className="flex items-center gap-2 mb-3">
            <Droplets className="w-4 h-4 text-blue-600" />
            <h3 className="display text-base font-bold">Irrigation Advisory</h3>
            <span className={cn(
              "ml-auto text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded",
              irrigation.need === "none" && "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
              irrigation.need === "light" && "bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300",
              irrigation.need === "moderate" && "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
              irrigation.need === "heavy" && "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
            )}>
              {irrigation.need} need
            </span>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300">{irrigation.when}</p>
          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{irrigation.note}</p>
        </div>

        {/* Crop advice */}
        <div className="tool-panel p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sprout className="w-4 h-4 text-green-600" />
            <h3 className="display text-base font-bold">
              {crop.emoji} {crop.name} — Advice for {district.name}
            </h3>
          </div>
          <ul className="space-y-2.5">
            {advice.map((a, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0 mt-2" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon className="w-3.5 h-3.5 text-white/60" />
      <div>
        <div className="text-[9px] text-sky-200 uppercase tracking-wide">{label}</div>
        <div className="text-xs font-bold tabular-nums">{value}</div>
      </div>
    </div>
  );
}
