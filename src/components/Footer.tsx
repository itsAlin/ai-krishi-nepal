import { Link } from "react-router-dom";
import { Sprout, Mail, Phone, MapPin, MessageCircle, Share2, Video, Camera } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold text-white leading-tight">KRISHI NEPAL</div>
                <div className="text-xs font-semibold text-green-400 leading-tight">HUB AI</div>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Empowering Nepali farmers through artificial intelligence. Modern tools for modern agriculture.
            </p>
            {/* Founder info in footer */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-800/50 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                AA
              </div>
              <div>
                <p className="text-xs text-gray-400">Founded by</p>
                <p className="text-sm font-semibold text-white">Alin Acharya</p>
              </div>
            </div>
            <div className="flex gap-3">
              {[MessageCircle, Share2, Video, Camera].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-green-700 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {["About Us", "AI Tools", "Pricing", "Blog", "Careers"].map(item => (
                <li key={item}>
                  <Link to="#" className="text-sm text-gray-400 hover:text-green-400 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Tools */}
          <div>
            <h4 className="text-white font-semibold mb-4">AI Tools</h4>
            <ul className="space-y-2.5">
              {["Crop Disease Detector", "Krishi Chatbot", "Fertilizer Advisor", "Weather Forecast", "Market Prices"].map(item => (
                <li key={item}>
                  <Link to="/tools" className="text-sm text-gray-400 hover:text-green-400 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" />
                <span>Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>hello@krishinepal.ai</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>+977-1-4XXXXXX</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} KRISHI NEPAL HUB AI. Built by Alin Acharya. {t("footer.rights")}
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="#" className="hover:text-gray-300">Privacy Policy</Link>
            <Link to="#" className="hover:text-gray-300">Terms of Service</Link>
            <Link to="#" className="hover:text-gray-300">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
