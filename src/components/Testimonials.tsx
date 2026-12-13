import { Star, Quote } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";

const testimonials = [
  {
    name: "Ram Bahadur Thapa",
    role: "Vegetable Farmer, Kavre",
    content: "The AI disease detector saved my entire tomato crop! It identified blight disease early and the treatment worked perfectly. My yield increased by 40% this season.",
    rating: 5,
    avatar: "👨‍🌾",
  },
  {
    name: "Sita Devi Sharma",
    role: "Rice Farmer, Chitwan",
    content: "Krishi Chatbot helped me understand when to apply fertilizer. The Nepali language support made it so easy. I don't need to call technicians anymore.",
    rating: 5,
    avatar: "👩‍🌾",
  },
  {
    name: "Hari Prasad Adhikari",
    role: "Agriculture Student, IAAS",
    content: "As an agriculture student, this platform is invaluable. The AI tools, market data, and crop calendar help me connect theory with real farming practice.",
    rating: 5,
    avatar: "🎓",
  },
  {
    name: "Maya Gurung",
    role: "Dairy Farmer, Pokhara",
    content: "The livestock health assistant helped me identify mastitis in my cows early. The treatment recommendations were accurate and saved me thousands in vet costs.",
    rating: 5,
    avatar: "🐄",
  },
  {
    name: "Krishna Bahadur Rai",
    role: "Cooperative Manager, Dhankuta",
    content: "We use KRISHI NEPAL HUB AI for our 200+ cooperative members. The market price dashboard helps farmers get fair prices. Truly transformative!",
    rating: 5,
    avatar: "🤝",
  },
  {
    name: "Anita Chaudhary",
    role: "Vegetable Farmer, Sarlahi",
    content: "Weather advisor alerts saved my crops from unexpected hailstorm. The irrigation scheduling helped me reduce water usage by 30%. Amazing technology!",
    rating: 5,
    avatar: "🌾",
  },
];

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t("testimonials.title")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Hear from farmers across Nepal who have transformed their agriculture with AI
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-green-100 dark:text-green-900" />

              <div className="flex items-center gap-2 mb-4">
                {[...Array(item.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                "{item.content}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 flex items-center justify-center text-xl">
                  {item.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">
                    {item.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {item.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
