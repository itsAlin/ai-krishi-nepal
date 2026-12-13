import { Link } from "react-router-dom";
import {
  Infinity as InfinityIcon, Check, Gift, Scan, MessageCircle, FlaskConical,
  CloudSun, Calculator, Heart, Calendar, TrendingUp, ArrowRight, ShieldCheck,
} from "lucide-react";

const INCLUDED = [
  { icon: Scan, title: "AI Crop Disease Detector", detail: "Unlimited scans · treatment + prevention for every diagnosis", ne: "बाली रोग पहिचान" },
  { icon: MessageCircle, title: "AI Krishi Chatbot", detail: "Unlimited chats · Nepali + English · voice input", ne: "कृषि सहायक" },
  { icon: FlaskConical, title: "Fertilizer Recommendation", detail: "22 crops · 7 soil types · exact Urea/DAP/MOP in kg", ne: "मल सिफारिस" },
  { icon: CloudSun, title: "Weather Advisor", detail: "30 districts · 7-day forecast · frost, hail & irrigation alerts", ne: "मौसम सल्लाह" },
  { icon: Calculator, title: "Farm Profit Calculator", detail: "Full cost breakdown · ROI · break-even price · per-Dhur profit", ne: "नाफा गणना" },
  { icon: Heart, title: "Livestock Health Assistant", detail: "6 animal types · 10 diseases · symptom matching · health log", ne: "पशु स्वास्थ्य" },
  { icon: Calendar, title: "Crop Calendar Generator", detail: "Day-by-day schedule from sowing to harvest", ne: "बाली पात्रो" },
  { icon: TrendingUp, title: "Market Price Dashboard", detail: "39 crops · 15 markets · 30-day trends · top movers", ne: "बजार मूल्य" },
];

const FREE_VS_PAID = [
  { feature: "AI disease scans", free: "Unlimited", paid: "5–20 per month" },
  { feature: "Chatbot questions", free: "Unlimited", paid: "Metered credits" },
  { feature: "Market price data", free: "All 39 crops, 15 markets", paid: "Top 3 crops only" },
  { feature: "Weather forecasts", free: "7-day + alerts", paid: "Paywalled after 3 days" },
  { feature: "Livestock assistant", free: "Included", paid: "Separate add-on" },
  { feature: "Nepali language + voice", free: "Included", paid: "Often unavailable" },
  { feature: "Account required", free: "No", paid: "Yes" },
  { feature: "Advertisements", free: "None", paid: "Usually present" },
  { feature: "Monthly cost", free: "Rs 0", paid: "Rs 499 – 1,999" },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Statement — deliberately not a centered trio */}
      <section className="relative overflow-hidden border-b border-gray-200 dark:border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50/60 to-white dark:from-green-950/25 dark:via-gray-950 dark:to-gray-950" />
        {/* terraced contour lines */}
        <svg className="absolute inset-x-0 bottom-0 w-full h-40 opacity-[0.07]" viewBox="0 0 1200 160" preserveAspectRatio="none">
          {Array.from({ length: 7 }).map((_, i) => (
            <path key={i} d={`M0 ${30 + i * 19} Q 300 ${10 + i * 21}, 600 ${34 + i * 18} T 1200 ${26 + i * 20}`} fill="none" stroke="#166534" strokeWidth="2.5" />
          ))}
        </svg>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full bg-green-600 text-white mb-6">
                <Gift className="w-3.5 h-3.5" /> No plans. No paywall. No catches.
              </div>
              <h1 className="display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-[0.95]">
                Everything is<br />
                <span className="text-green-700 dark:text-green-400">free.</span> Forever.
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-6 max-w-xl leading-relaxed">
                Every AI tool on KRISHI NEPAL HUB AI is fully unlocked for every farmer in Nepal.
                No trial, no credit card, no usage cap, no account needed to start.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-green-200 dark:border-green-900/60 bg-white dark:bg-gray-900 p-7 shadow-xl shadow-green-900/5">
                <div className="flex items-baseline gap-2">
                  <span className="display text-6xl font-extrabold text-gray-900 dark:text-white tabular-nums leading-none">Rs 0</span>
                  <span className="text-sm text-gray-500 font-medium">/ month</span>
                </div>
                <p className="text-sm text-gray-500 mt-2 mb-5">Per farmer, per cooperative, per district. Unlimited everything.</p>
                <ul className="space-y-2 mb-6">
                  {["All 8 AI tools unlocked", "Unlimited scans and chats", "No advertisements", "Nepali + English + voice", "Works on any phone"].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/tools" className="btn-primary w-full justify-center flex items-center gap-2 text-sm">
                  Start using the tools <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-[11px] text-gray-400 text-center mt-3">No sign-up required</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
            <h2 className="display text-3xl font-extrabold text-gray-900 dark:text-white">What you get, at no cost</h2>
            <span className="text-sm text-gray-500">8 tools · 22 crops · 30 districts · 39 market prices</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {INCLUDED.map((item, i) => (
              <Link
                key={item.title}
                to={`/tools/${["crop-disease", "krishi-chatbot", "fertilizer", "weather", "profit-calc", "livestock", "crop-calendar", "market-prices"][i]}`}
                className="group flex items-start gap-4 p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-green-300 dark:hover:border-green-800 hover:shadow-md transition-all grow-in"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-green-50 dark:bg-green-950/40 border border-green-100 dark:border-green-900/50 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <item.icon className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">{item.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{item.detail}</p>
                  <p className="text-[11px] text-gray-400 mt-1">{item.ne}</p>
                </div>
                <InfinityIcon className="w-4 h-4 text-green-600 flex-shrink-0 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Free vs paid */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/40 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="display text-3xl font-extrabold text-gray-900 dark:text-white mb-2">How we compare</h2>
          <p className="text-gray-500 mb-8">Typical paid agri-tech apps in South Asia charge Rs 499–1,999 per month for less.</p>

          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
            <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-gray-100 dark:bg-gray-800/60 text-[11px] font-bold uppercase tracking-wider text-gray-500">
              <div className="px-4 py-3">Feature</div>
              <div className="px-4 py-3 text-green-700 dark:text-green-400">KRISHI NEPAL HUB AI</div>
              <div className="px-4 py-3">Typical paid app</div>
            </div>
            {FREE_VS_PAID.map((row, i) => (
              <div key={row.feature} className={cnRow(i)}>
                <div className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{row.feature}</div>
                <div className="px-4 py-3 text-sm font-semibold text-green-700 dark:text-green-400 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 flex-shrink-0" /> {row.free}
                </div>
                <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-500">{row.paid}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why free */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="display text-3xl font-extrabold text-gray-900 dark:text-white mb-8">Why we keep it free</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: Heart, title: "Farmers shouldn't pay to farm better", body: "Nepali farmers earn on thin margins. Charging them for advice they need most would exclude exactly the people we exist to serve." },
              { icon: ShieldCheck, title: "Funded by partners, not subscriptions", body: "Development is supported by agricultural development partners, cooperative programs and government digital-agriculture initiatives." },
              { icon: InfinityIcon, title: "Scale creates impact, not profit", body: "The more farmers who use it, the better the models get. Open access improves accuracy for everyone — including you." },
            ].map(c => (
              <div key={c.title} className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
                <c.icon className="w-6 h-6 text-green-600 dark:text-green-400 mb-4" />
                <h3 className="display font-bold text-gray-900 dark:text-white mb-2">{c.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border-l-4 border-green-600 bg-green-50 dark:bg-green-950/30 p-6">
            <blockquote className="text-gray-700 dark:text-gray-300 leading-relaxed italic">
              "A farmer who can't afford a subscription is exactly the farmer who needs this most. That is why there is no subscription."
            </blockquote>
            <footer className="mt-3 text-sm font-semibold text-gray-900 dark:text-white not-italic">
              — Alin Acharya, Founder
            </footer>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-green-700 via-emerald-700 to-teal-800 p-10 sm:p-12 text-white relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
              <div>
                <h2 className="display text-3xl font-extrabold mb-2">Open every tool right now</h2>
                <p className="text-green-100">No account, no card, no waiting. Pick a tool and start.</p>
              </div>
              <Link to="/tools" className="bg-white text-green-800 px-7 py-3.5 rounded-xl font-bold hover:bg-green-50 transition-colors flex items-center gap-2 shadow-lg whitespace-nowrap">
                Launch tools <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function cnRow(i: number) {
  return `grid grid-cols-[1.4fr_1fr_1fr] border-t border-gray-100 dark:border-gray-800 ${i % 2 === 1 ? "bg-gray-50/60 dark:bg-gray-950/30" : ""}`;
}
