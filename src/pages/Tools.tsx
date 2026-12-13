import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Scan, MessageCircle, FlaskConical, CloudSun,
  Calculator, Heart, Calendar, TrendingUp,
  ArrowRight, Search, Infinity as InfinityIcon
} from "lucide-react";


const toolsData = [
  {
    id: "crop-disease",
    title: "AI Crop Disease Detector",
    shortDesc: "Upload crop images for instant disease identification",
    description: "Our advanced computer vision AI analyzes crop images to detect diseases with 97.5% accuracy. Get detailed treatment plans, prevention methods, and confidence scores for each diagnosis.",
    icon: Scan,
    color: "from-red-500 to-rose-600",
    bg: "bg-red-50 dark:bg-red-950/30",
    features: ["Image upload & camera capture", "Disease identification", "Confidence scoring", "Treatment recommendations", "Prevention guidelines", "Report generation"],
    usage: "15,000+ scans performed",
    cta: "Scan Your Crop",
  },
  {
    id: "krishi-chatbot",
    title: "AI Krishi Chatbot",
    shortDesc: "Nepali language agricultural assistant",
    description: "Get instant answers to all your farming questions in Nepali or English. Our chatbot understands agriculture deeply — from crop management to pest control, soil health to market trends.",
    icon: MessageCircle,
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    features: ["Nepali & English support", "Voice input capability", "Conversation history", "Smart recommendations", "Topic categorization", "24/7 availability"],
    usage: "25,000+ questions answered",
    cta: "Chat Now",
  },
  {
    id: "fertilizer",
    title: "AI Fertilizer Recommendation",
    shortDesc: "Smart fertilizer scheduling for optimal yield",
    description: "Get personalized fertilizer recommendations based on your crop type, soil analysis, land size, and growth stage. Optimize nutrient application for maximum yield with minimum waste.",
    icon: FlaskConical,
    color: "from-amber-500 to-orange-600",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    features: ["Crop-specific schedules", "Soil type analysis", "Land size calculation", "NPK ratio optimization", "Organic alternatives", "Cost estimation"],
    usage: "10,000+ recommendations",
    cta: "Get Recommendation",
  },
  {
    id: "weather",
    title: "AI Weather Advisor",
    shortDesc: "Hyperlocal forecasts & irrigation alerts",
    description: "Stay ahead of weather with AI-powered forecasts. Receive irrigation alerts, severe weather warnings, and crop-specific advice tailored to your exact farm location.",
    icon: CloudSun,
    color: "from-cyan-500 to-blue-600",
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    features: ["7-day hyperlocal forecast", "Irrigation scheduling", "Frost & hail warnings", "Crop-specific advice", "Historical weather data", "SMS alerts"],
    usage: "Daily forecasts for 30 districts",
    cta: "Check Weather",
  },
  {
    id: "profit-calc",
    title: "Farm Profit Calculator",
    shortDesc: "Calculate & optimize your farm profitability",
    description: "Track all your farm expenses, input expected yield and market prices, and get detailed profit analysis. Identify areas for cost optimization and increased revenue.",
    icon: Calculator,
    color: "from-green-500 to-emerald-600",
    bg: "bg-green-50 dark:bg-green-950/30",
    features: ["Expense tracking", "Yield estimation", "Market price integration", "Profit/loss analysis", "Cost optimization tips", "Printable reports"],
    usage: "5,000+ farms analyzed",
    cta: "Calculate Profit",
  },
  {
    id: "livestock",
    title: "Livestock Health Assistant",
    shortDesc: "AI-powered animal health monitoring",
    description: "Monitor your livestock health with AI. Identify common diseases, get care recommendations, and maintain health records for all your animals.",
    icon: Heart,
    color: "from-pink-500 to-rose-600",
    bg: "bg-pink-50 dark:bg-pink-950/30",
    features: ["Disease identification", "Symptom checker", "Care protocols", "Health records", "Vaccination reminders", "Nutrition advice"],
    usage: "8,000+ health checks",
    cta: "Check Health",
  },
  {
    id: "crop-calendar",
    title: "Crop Calendar Generator",
    shortDesc: "Personalized planting & harvesting schedule",
    description: "Generate complete crop calendars tailored to your location, crop type, and climate. Never miss critical planting, fertilizing, or harvesting windows again.",
    icon: Calendar,
    color: "from-purple-500 to-violet-600",
    bg: "bg-purple-50 dark:bg-purple-950/30",
    features: ["Planting schedule", "Fertilizer timeline", "Harvest calendar", "Season-based planning", "Reminder system", "Multi-crop support"],
    usage: "12,000+ calendars created",
    cta: "Generate Calendar",
  },
  {
    id: "market-prices",
    title: "Market Price Dashboard",
    shortDesc: "Real-time crop prices across Nepal",
    description: "Track daily crop prices from major markets across Nepal. Analyze price trends, compare markets, and make informed decisions about when and where to sell.",
    icon: TrendingUp,
    color: "from-teal-500 to-green-600",
    bg: "bg-teal-50 dark:bg-teal-950/30",
    features: ["Daily price updates", "Price trend charts", "Market comparison", "Price prediction", "SMS price alerts", "Historical data"],
    usage: "30+ markets tracked",
    cta: "View Prices",
  },
];

export default function Tools() {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = toolsData.filter(
    t => t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
         t.shortDesc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-950 dark:via-green-950/10 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full bg-green-600 text-white mb-5">
              <InfinityIcon className="w-3.5 h-3.5" /> All 8 tools free forever
            </div>
            <h1 className="display text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
              AI-Powered Agricultural Tools
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Every tool works instantly — no sign-up, no subscription, no usage limits. English and Nepali supported throughout.
            </p>
          </div>
          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tools..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="input-field pl-12"
            />
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((tool) => (
              <div
                key={tool.id}
                className="group bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:border-green-300 dark:hover:border-green-700 card-hover flex flex-col"
              >
                <div className={`w-14 h-14 rounded-xl ${tool.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <tool.icon className={`w-7 h-7 text-${tool.color.split('-')[1]}-600 dark:text-${tool.color.split('-')[1]}-400`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {tool.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-grow">
                  {tool.description}
                </p>
                <div className="space-y-2 mb-4">
                  {tool.features.slice(0, 4).map((f, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      {f}
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-gray-400 mb-3 tabular-nums">{tool.usage}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/40 px-2 py-1 rounded">
                    <InfinityIcon className="w-3 h-3" /> Free
                  </span>
                  <Link
                    to={`/tools/${tool.id}`}
                    className="flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400 hover:underline"
                  >
                    {tool.cta} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
