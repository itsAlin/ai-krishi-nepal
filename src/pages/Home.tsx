import PriceTicker from "../components/PriceTicker";
import Hero from "../components/Hero";
import AIToolsGrid from "../components/AIToolsGrid";
import StatisticsSection from "../components/StatisticsSection";
import Testimonials from "../components/Testimonials";
import NewsSection from "../components/NewsSection";
import MarketPriceWidget from "../components/MarketPriceWidget";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <>
      <PriceTicker />
      <Hero />
      <AIToolsGrid />
      <StatisticsSection />

      {/* Market Prices + Why Choose Us dual section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <MarketPriceWidget />
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-4 py-2 rounded-full text-sm font-medium mb-4 w-fit">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Why Choose KRISHI NEPAL HUB AI?
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Making Smart Farming Accessible
              </h2>
              <div className="space-y-4">
                {[
                  { title: "AI-Powered Accuracy", desc: "Our models are trained on Nepal-specific agricultural data for 97%+ accuracy in disease detection" },
                  { title: "Nepali Language First", desc: "Full interface and voice support in Nepali — designed for farmers, not just tech experts" },
                  { title: "Offline Capable", desc: "Download reports and advice for offline access in areas with limited connectivity" },
                  { title: "Free for Everyone", desc: "All 8 AI tools are completely free — no subscription, no usage limits, no advertisements, ever" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</h4>
                      <p className="text-sm text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <NewsSection />
      <CTASection />
    </>
  );
}
