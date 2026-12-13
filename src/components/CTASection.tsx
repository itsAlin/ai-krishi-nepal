import { Link } from "react-router-dom";
import { ArrowRight, Sprout } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative p-8 sm:p-16 rounded-3xl bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 overflow-hidden shadow-2xl shadow-green-500/25">
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

          <div className="relative">
            <Sprout className="w-12 h-12 text-green-200 mx-auto mb-6" />
            <h2 className="display text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Every tool is free. Start right now.
            </h2>
            <p className="text-green-100 text-lg mb-6 max-w-xl mx-auto">
              No subscription, no usage limits, no account needed. 50,000+ Nepali farmers already use it.
            </p>

            {/* Founder Quote */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                AA
              </div>
              <p className="text-green-100/80 text-sm italic max-w-md text-left">
                "We're building Nepal's AI-powered agricultural future — one farm at a time."
                <span className="block text-white/90 font-medium not-italic mt-1 text-xs">— Alin Acharya, Founder</span>
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/tools"
                className="bg-white text-green-800 px-8 py-3.5 rounded-xl font-bold hover:bg-green-50 transition-colors flex items-center gap-2 shadow-lg"
              >
                Open the AI Tools <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/signup"
                className="bg-white/20 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/30 transition-colors backdrop-blur-sm"
              >
                Save my reports (free account)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
