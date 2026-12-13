import { Leaf, Users, MapPin, TrendingUp, CloudSun, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "50,000+", label: "Farmers Registered", suffix: "" },
  { icon: MapPin, value: "77", label: "Districts Covered", suffix: "" },
  { icon: Leaf, value: "97.5", label: "Disease Detection Rate", suffix: "%" },
  { icon: TrendingUp, value: "40", label: "Average Yield Increase", suffix: "%" },
  { icon: CloudSun, value: "15,000+", label: "Weather Alerts Sent", suffix: "" },
  { icon: Award, value: "25+", label: "Partner Organizations", suffix: "" },
];

export default function StatisticsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 80%, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-green-200 max-w-2xl mx-auto text-lg">
            Transforming Nepal's agriculture landscape with data-driven AI solutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <stat.icon className="w-8 h-8 text-green-300 mx-auto mb-3" />
              <div className="text-3xl font-bold mb-1">
                {stat.value}<span className="text-green-300">{stat.suffix}</span>
              </div>
              <div className="text-sm text-green-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
