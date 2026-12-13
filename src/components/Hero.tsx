import { Link } from "react-router-dom";
import { ArrowRight, Play, Leaf, ShieldCheck, Zap, TrendingUp } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { useEffect, useState } from "react";

const stats = [
  { value: "50,000+", labelKey: "stats.farmers", icon: Leaf },
  { value: "97%", labelKey: "stats.accuracy", icon: ShieldCheck },
  { value: "77", labelKey: "stats.districts", icon: Zap },
  { value: "24/7", labelKey: "stats.support", icon: TrendingUp },
];

export default function Hero() {
  const { t } = useLanguage();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-950 dark:via-green-950/20 dark:to-gray-950">
        <div
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(34,197,94,0.15), transparent 80%)`,
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Floating decoration */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-green-300/20 dark:bg-green-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-300/20 dark:bg-emerald-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="flex items-center gap-2 flex-wrap animate-fade-up">
              <div className="inline-flex items-center gap-2 bg-green-600 text-white px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em]">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                100% Free · All 8 tools
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 px-3 py-1.5 rounded-full text-xs font-medium">
                No sign-up required
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
              {t("hero.title")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
                {t("hero.titleHighlight")}
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
              {t("hero.subtitle")}
            </p>

            {/* Founder Badge */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm border border-gray-100 dark:border-gray-800 max-w-fit">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-lg font-bold shadow shadow-amber-500/25">
                AA
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Founded by</p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">Alin Acharya</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/signup" className="btn-primary flex items-center gap-2 group text-base">
                {t("hero.cta1")}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/tools" className="btn-outline flex items-center gap-2 text-base">
                <Play className="w-5 h-5" />
                {t("hero.cta2")}
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="text-center p-3 rounded-2xl bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm border border-gray-100 dark:border-gray-800"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <stat.icon className="w-5 h-5 text-green-600 dark:text-green-400 mx-auto mb-1" />
                  <div className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{t(stat.labelKey)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Animated Illustration */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Main circle */}
              <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 flex items-center justify-center shadow-2xl shadow-green-500/30 animate-float">
                <div className="text-center text-white p-8">
                  <Leaf className="w-16 h-16 mx-auto mb-4 opacity-90" />
                  <div className="text-3xl font-bold">कृषि AI</div>
                  <div className="text-green-100 text-sm mt-2">Smart Farming for Nepal</div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">AI Accuracy</div>
                    <div className="text-sm font-bold">97.5%</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-2 -left-4 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: "2s" }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Real-time</div>
                    <div className="text-sm font-bold">Analysis</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 -right-8 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Yield Boost</div>
                    <div className="text-sm font-bold">+40%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-950 to-transparent pointer-events-none" />
    </section>
  );
}
