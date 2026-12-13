import { Link } from "react-router-dom";
import {
  Scan, MessageCircle, FlaskConical, CloudSun,
  Calculator, Heart, Calendar, TrendingUp, ArrowRight
} from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";

const tools = [
  {
    id: "crop-disease",
    title: "AI Crop Disease Detector",
    description: "Upload crop images for instant disease identification with 97% accuracy. Get treatment recommendations and prevention methods.",
    icon: Scan,
    color: "from-red-500 to-rose-600",
    bg: "bg-red-50 dark:bg-red-950/30",
    textColor: "text-red-600 dark:text-red-400",
  },
  {
    id: "krishi-chatbot",
    title: "AI Krishi Chatbot",
    description: "Nepali language chatbot with voice support. Get instant answers to all your farming questions 24/7.",
    icon: MessageCircle,
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "fertilizer",
    title: "AI Fertilizer Recommendation",
    description: "Smart fertilizer recommendations based on crop type, soil conditions, and land size for optimal yield.",
    icon: FlaskConical,
    color: "from-amber-500 to-orange-600",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    textColor: "text-amber-600 dark:text-amber-400",
  },
  {
    id: "weather",
    title: "AI Weather Advisor",
    description: "Hyperlocal weather forecasts with irrigation alerts, severe weather warnings, and crop-specific advice.",
    icon: CloudSun,
    color: "from-cyan-500 to-blue-600",
    bg: "bg-cyan-50 dark:bg-cyan-950/30",
    textColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    id: "profit-calc",
    title: "Farm Profit Calculator",
    description: "Calculate your farm's profitability. Track expenses, yield, market prices, and get net profit analysis.",
    icon: Calculator,
    color: "from-green-500 to-emerald-600",
    bg: "bg-green-50 dark:bg-green-950/30",
    textColor: "text-green-600 dark:text-green-400",
  },
  {
    id: "livestock",
    title: "Livestock Health Assistant",
    description: "AI-powered livestock disease identification and care recommendations for healthy animals.",
    icon: Heart,
    color: "from-pink-500 to-rose-600",
    bg: "bg-pink-50 dark:bg-pink-950/30",
    textColor: "text-pink-600 dark:text-pink-400",
  },
  {
    id: "crop-calendar",
    title: "Crop Calendar Generator",
    description: "Generate personalized crop calendars with planting, fertilizing, and harvesting schedules.",
    icon: Calendar,
    color: "from-purple-500 to-violet-600",
    bg: "bg-purple-50 dark:bg-purple-950/30",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    id: "market-prices",
    title: "Market Price Dashboard",
    description: "Real-time crop prices across Nepal. Track price trends and make informed selling decisions.",
    icon: TrendingUp,
    color: "from-teal-500 to-green-600",
    bg: "bg-teal-50 dark:bg-teal-950/30",
    textColor: "text-teal-600 dark:text-teal-400",
  },
];

export default function AIToolsGrid() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            AI-Powered Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t("tools.title")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t("tools.subtitle")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, i) => (
            <Link
              key={tool.id}
              to={`/tools/${tool.id}`}
              className="group relative p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-green-200 dark:hover:border-green-800 card-hover overflow-hidden"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* Gradient hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-transparent to-emerald-500/0 group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />

              <div className={`w-12 h-12 rounded-xl ${tool.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <tool.icon className={`w-6 h-6 ${tool.textColor}`} />
              </div>

              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors leading-tight">
                  {tool.title}
                </h3>
                <span className="text-[9px] font-bold uppercase tracking-wider text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/50 px-1.5 py-0.5 rounded flex-shrink-0">
                  Free
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                {tool.description}
              </p>

              <div className="flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400 opacity-0 group-hover:opacity-100 transition-opacity">
                Try Now <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
