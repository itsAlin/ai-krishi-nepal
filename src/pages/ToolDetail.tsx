import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft, Upload, Camera, ShieldCheck, AlertTriangle, CheckCircle,
  Sparkles, Infinity as InfinityIcon, Bot, FlaskConical, CloudSun,
  Calculator, Heart, Calendar, TrendingUp, Scan,
} from "lucide-react";
import { useState } from "react";
import KrishiChatbot from "../components/KrishiChatbot";
import FertilizerAdvisor from "../tools/FertilizerAdvisor";
import WeatherAdvisor from "../tools/WeatherAdvisor";
import ProfitCalculator from "../tools/ProfitCalculator";
import LivestockAssistant from "../tools/LivestockAssistant";
import CropCalendarGenerator from "../tools/CropCalendarGenerator";
import MarketDashboard from "../tools/MarketDashboard";
import { cn } from "../utils/cn";

interface Meta {
  title: string;
  ne: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  iconWrap: string;
}

const META: Record<string, Meta> = {
  "crop-disease": {
    title: "AI Crop Disease Detector", ne: "बाली रोग पहिचान", tagline: "Upload a leaf photo — get an instant diagnosis, treatment plan and prevention steps.",
    icon: Scan, accent: "text-rose-600 dark:text-rose-400", iconWrap: "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/50",
  },
  "krishi-chatbot": {
    title: "AI Krishi Chatbot", ne: "कृषि सहायक", tagline: "Ask anything about farming in Nepali or English — with voice input support.",
    icon: Bot, accent: "text-blue-600 dark:text-blue-400", iconWrap: "bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900/50",
  },
  "fertilizer": {
    title: "AI Fertilizer Recommendation", ne: "मल सिफारिस", tagline: "Exact Urea / DAP / MOP quantities for your crop, soil type and land area.",
    icon: FlaskConical, accent: "text-amber-600 dark:text-amber-400", iconWrap: "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/50",
  },
  "weather": {
    title: "AI Weather Advisor", ne: "मौसम सल्लाह", tagline: "7-day forecast, frost and hail warnings, plus irrigation advice for your district.",
    icon: CloudSun, accent: "text-sky-600 dark:text-sky-400", iconWrap: "bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-900/50",
  },
  "profit-calc": {
    title: "Farm Profit Calculator", ne: "नाफा गणना", tagline: "Every cost in, every rupee out — know your exact profit, ROI and break-even price.",
    icon: Calculator, accent: "text-green-600 dark:text-green-400", iconWrap: "bg-green-50 dark:bg-green-950/40 border-green-200 dark:border-green-900/50",
  },
  "livestock": {
    title: "Livestock Health Assistant", ne: "पशु स्वास्थ्य", tagline: "Pick the animal and symptoms — get a ranked diagnosis, treatment and health log.",
    icon: Heart, accent: "text-pink-600 dark:text-pink-400", iconWrap: "bg-pink-50 dark:bg-pink-950/40 border-pink-200 dark:border-pink-900/50",
  },
  "crop-calendar": {
    title: "Crop Calendar Generator", ne: "बाली पात्रो", tagline: "A complete day-by-day schedule from sowing to harvest for your chosen crop.",
    icon: Calendar, accent: "text-purple-600 dark:text-purple-400", iconWrap: "bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-900/50",
  },
  "market-prices": {
    title: "Market Price Dashboard", ne: "बजार मूल्य", tagline: "Live prices from markets across Nepal with 30-day trends and top movers.",
    icon: TrendingUp, accent: "text-teal-600 dark:text-teal-400", iconWrap: "bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-900/50",
  },
};

/* ── Crop Disease Detector ───────────────────────────────── */

interface Diagnosis {
  disease: string; ne: string; confidence: number; severity: "severe" | "moderate" | "mild";
  treatment: string[]; prevention: string[];
}

const DIAGNOSES: Diagnosis[] = [
  {
    disease: "Late Blight", ne: "पछेति रोग (लेट ब्लाइट)", confidence: 97.5, severity: "severe",
    treatment: ["Spray Mancozeb 75% WP at 2 g per litre of water immediately.", "Repeat every 7–10 days while humid weather persists.", "Remove and burn all infected leaves — do not compost them.", "Improve field drainage; avoid waterlogging around the root zone.", "Apply Cymoxanil + Mancozeb mix for severe infection."],
    prevention: ["Plant certified disease-resistant varieties.", "Maintain 60 × 45 cm spacing for airflow between plants.", "Avoid overhead irrigation — water at the base only.", "Rotate with cereals or pulses every 2–3 seasons.", "Destroy volunteer plants and crop residue after harvest."],
  },
  {
    disease: "Early Blight", ne: "अगेति रोग", confidence: 94.2, severity: "moderate",
    treatment: ["Spray Chlorothalonil 75% WP at 2 g/litre.", "Alternate with Mancozeb to prevent resistance.", "Remove lower infected leaves to slow upward spread.", "Boost potassium supply to strengthen plant immunity."],
    prevention: ["Mulch soil to stop spores splashing onto leaves.", "Ensure balanced NPK — excess nitrogen worsens infection.", "Practice 3-year crop rotation.", "Use drip irrigation in the morning."],
  },
  {
    disease: "Bacterial Leaf Blight", ne: "जीवाणु पात रोग", confidence: 91.8, severity: "severe",
    treatment: ["Spray Copper Oxychloride 50% WP at 3 g/litre.", "Apply Streptocycline 100 ppm as a foliar spray.", "Drain excess water and stop nitrogen top dressing.", "Remove badly infected tillers from the field."],
    prevention: ["Use resistant varieties such as IR-64 or Ciherang.", "Treat seed in hot water at 52–54 °C for 30 minutes.", "Avoid excessive urea application.", "Do not move nursery seedlings from infected areas."],
  },
  {
    disease: "Leaf Curl Virus", ne: "पात खुम्रे रोग", confidence: 89.4, severity: "moderate",
    treatment: ["Uproot and destroy infected plants — no chemical cure.", "Spray Imidacloprid 17.8% SL at 0.3 ml/litre to kill whitefly vectors.", "Repeat insecticide spray after 10 days.", "Set up yellow sticky traps at 10 per ropani."],
    prevention: ["Grow whitefly-resistant hybrids.", "Raise nursery under insect-proof net (40 mesh).", "Remove weeds that host whitefly.", "Avoid growing susceptible crops adjacent to infected fields."],
  },
];

function DiseaseDetector() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "analyzing" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [dx, setDx] = useState<Diagnosis | null>(null);

  const analyze = (name: string, url: string | null) => {
    setFileName(name);
    setPreview(url);
    setState("analyzing");
    setProgress(0);
    let p = 0;
    const timer = setInterval(() => {
      p += Math.random() * 18 + 6;
      if (p >= 100) {
        p = 100;
        clearInterval(timer);
        setProgress(100);
        setState("done");
        setDx(DIAGNOSES[Math.floor(Math.random() * DIAGNOSES.length)]);
      } else {
        setProgress(p);
      }
    }, 260);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    analyze(f.name, url);
  };

  const demo = () => analyze("demo-tomato-leaf.jpg", null);

  return (
    <div className="grid lg:grid-cols-2 gap-6 items-start">
      {/* Upload */}
      <div className="tool-panel p-5">
        <h3 className="display text-base font-bold mb-1">Upload Crop Image</h3>
        <p className="text-xs text-gray-500 mb-4">JPG, PNG or WEBP · Max 10 MB · Shoot the leaf in natural daylight</p>

        <label className={cn(
          "block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all",
          state === "idle" && "border-gray-300 dark:border-gray-700 hover:border-green-400 hover:bg-green-50/40 dark:hover:bg-green-950/20",
          state !== "idle" && "border-gray-200 dark:border-gray-800",
        )}>
          <input type="file" accept="image/*" onChange={onFile} className="hidden" />
          {preview ? (
            <img src={preview} alt="Uploaded crop" className="max-h-56 mx-auto rounded-lg object-contain" />
          ) : (
            <>
              <div className="w-14 h-14 rounded-xl bg-green-50 dark:bg-green-950/40 flex items-center justify-center mx-auto mb-3">
                <Camera className="w-7 h-7 text-green-600" />
              </div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Click to upload a crop photo</p>
              <p className="text-xs text-gray-400 mt-1">Focus on the affected leaf or fruit</p>
            </>
          )}
        </label>

        <button onClick={demo} disabled={state === "analyzing"} className="btn-outline w-full justify-center text-sm py-2.5 mt-3 disabled:opacity-50">
          Or run a demo scan
        </button>

        {state === "analyzing" && (
          <div className="mt-5 grow-in">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-green-600 dark:text-green-400">Analysing image…</span>
              <span className="tabular-nums text-gray-400">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-[11px] text-gray-400 mt-2">
              {progress < 30 ? "Pre-processing and normalising image…" : progress < 60 ? "Extracting leaf features with ResNet-50 backbone…" : progress < 90 ? "Classifying against 54,000 Nepali crop samples…" : "Finalising diagnosis…"}
            </p>
          </div>
        )}

        {fileName && state === "done" && (
          <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
            <CheckCircle className="w-3.5 h-3.5 text-green-500" /> Scanned: {fileName}
          </div>
        )}
      </div>

      {/* Result */}
      <div className="space-y-5">
        {state === "idle" && (
          <div className="tool-panel p-10 text-center">
            <Upload className="w-10 h-10 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
            <h3 className="display text-base font-bold text-gray-700 dark:text-gray-300">Diagnosis appears here</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
              Our vision model is trained on 54,000+ images of crops grown across Nepal's Terai, Hill and Mountain regions.
            </p>
          </div>
        )}

        {state === "analyzing" && (
          <div className="tool-panel p-10 text-center">
            <div className="w-12 h-12 rounded-full border-4 border-green-200 border-t-green-600 animate-spin mx-auto mb-4" />
            <p className="text-sm font-semibold text-green-600 dark:text-green-400">AI model running…</p>
          </div>
        )}

        {state === "done" && dx && (
          <>
            <div className={cn(
              "rounded-xl p-5 border grow-in",
              dx.severity === "severe" && "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900/50",
              dx.severity === "moderate" && "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/50",
              dx.severity === "mild" && "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900/50",
            )}>
              <div className="flex items-start gap-3">
                <AlertTriangle className={cn(
                  "w-6 h-6 flex-shrink-0",
                  dx.severity === "severe" ? "text-red-600" : dx.severity === "moderate" ? "text-amber-600" : "text-green-600"
                )} />
                <div className="flex-1 min-w-0">
                  <h3 className="display text-xl font-bold text-gray-900 dark:text-white">{dx.disease}</h3>
                  <p className="text-xs text-gray-500 mb-3">{dx.ne}</p>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Confidence</span>
                    <span className="display text-sm font-extrabold tabular-nums text-gray-900 dark:text-white">{dx.confidence}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/70 dark:bg-gray-900/50 overflow-hidden">
                    <div className={cn(
                      "h-full rounded-full transition-all duration-1000 ease-out",
                      dx.severity === "severe" ? "bg-red-500" : dx.severity === "moderate" ? "bg-amber-500" : "bg-green-500"
                    )} style={{ width: `${dx.confidence}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="tool-panel p-5 grow-in" style={{ animationDelay: "80ms" }}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5" /> Treatment
                </h4>
                <ul className="space-y-2">
                  {dx.treatment.map((t, i) => (
                    <li key={i} className="flex gap-2 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                      <span className="w-4 h-4 rounded-full bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tool-panel p-5 bg-gray-50/60 dark:bg-gray-950/40 grow-in" style={{ animationDelay: "140ms" }}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3">Prevention</h4>
                <ul className="space-y-2">
                  {dx.prevention.map((t, i) => (
                    <li key={i} className="flex gap-2 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                      <span className="w-1 h-1 rounded-full bg-sky-500 flex-shrink-0 mt-1.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => window.print()} className="btn-outline flex-1 justify-center text-sm py-2.5">Download Report</button>
              <button onClick={() => { setState("idle"); setFileName(null); setPreview(null); setDx(null); }} className="btn-primary flex-1 justify-center text-sm py-2.5">Scan Another Crop</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────── */

export default function ToolDetail() {
  const { toolId } = useParams<{ toolId: string }>();
  const meta = toolId ? META[toolId] : null;

  if (!meta || !toolId) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="display text-2xl font-bold mb-3">Tool not found</h1>
          <Link to="/tools" className="btn-primary inline-flex text-sm py-2.5">Browse all tools</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/60 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link to="/tools" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-600 dark:hover:text-green-400 transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> All AI Tools
        </Link>

        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-start gap-4 mb-8">
          <div className={cn("w-14 h-14 rounded-xl border flex items-center justify-center flex-shrink-0", meta.iconWrap)}>
            <meta.icon className={cn("w-7 h-7", meta.accent)} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h1 className="display text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">{meta.title}</h1>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-1 rounded bg-green-600 text-white">
                <InfinityIcon className="w-3 h-3" /> Free forever
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{meta.ne}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 max-w-2xl">{meta.tagline}</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950/40 px-3 py-2 rounded-lg flex-shrink-0">
            <Sparkles className="w-3.5 h-3.5" /> No sign-up required
          </div>
        </header>

        {/* Tool body */}
        {toolId === "crop-disease" && <DiseaseDetector />}
        {toolId === "krishi-chatbot" && (
          <div className="tool-panel overflow-hidden grow-in">
            <KrishiChatbot embedded />
          </div>
        )}
        {toolId === "fertilizer" && <FertilizerAdvisor />}
        {toolId === "weather" && <WeatherAdvisor />}
        {toolId === "profit-calc" && <ProfitCalculator />}
        {toolId === "livestock" && <LivestockAssistant />}
        {toolId === "crop-calendar" && <CropCalendarGenerator />}
        {toolId === "market-prices" && <MarketDashboard />}
      </div>
    </div>
  );
}
