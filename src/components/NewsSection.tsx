import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const news = [
  {
    title: "AI Disease Detection Helps Save Potato Crops in Kavre",
    excerpt: "Farmers in Kavre district report 40% reduction in crop losses after using KRISHI NEPAL HUB AI's disease detection tool.",
    date: "Dec 15, 2025",
    readTime: "3 min read",
    category: "Success Story",
    color: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  },
  {
    title: "Government Partners with KRISHI NEPAL HUB AI for Digital Agriculture Initiative",
    excerpt: "Ministry of Agriculture announces collaboration to bring AI-powered farming tools to all 77 districts of Nepal.",
    date: "Dec 10, 2025",
    readTime: "5 min read",
    category: "Partnership",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  },
  {
    title: "New Fertilizer Recommendation Engine Launched with 95% Accuracy",
    excerpt: "Our latest AI model trained on Nepali soil data provides personalized fertilizer schedules for 50+ crop varieties.",
    date: "Dec 5, 2025",
    readTime: "4 min read",
    category: "Product Update",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  },
];

export default function NewsSection() {
  return (
    <section className="py-16 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Latest Updates
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Agriculture News & Insights
            </h2>
          </div>
          <Link to="#" className="btn-outline flex items-center gap-2 text-sm">
            View All News <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map((item, i) => (
            <article
              key={i}
              className="group bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 card-hover"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${item.color}`}>
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {item.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {item.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {item.date}
                  </span>
                  <Link to="#" className="text-sm font-medium text-green-600 dark:text-green-400 flex items-center gap-1 hover:underline">
                    Read more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
