import { Link } from "react-router-dom";
import {
  Sprout, Target, Heart, Eye, ArrowRight, Award, Globe,
  Mail, MapPin, Briefcase, GraduationCap,
  Quote, Star, Users, MessageCircle, Share2
} from "lucide-react";

const values = [
  { icon: Target, title: "Our Mission", description: "Transform Nepal's agriculture sector through AI-powered solutions that help farmers increase productivity, reduce costs, and maximize profits." },
  { icon: Eye, title: "Our Vision", description: "A Nepal where every farmer has access to cutting-edge AI technology, making agriculture profitable, sustainable, and resilient to climate change." },
  { icon: Heart, title: "Our Commitment", description: "We are committed to keeping our platform accessible to all Nepali farmers, with Nepali language support and affordable pricing for everyone." },
];

const team = [
  { name: "Agriculture Experts", role: "Domain Specialists", avatar: "🌾", bio: "Team of agronomists and agriculture scientists ensuring AI recommendations are practical and accurate." },
  { name: "AI Engineers", role: "Technology Team", avatar: "🤖", bio: "World-class AI engineers building custom models trained on Nepal-specific agricultural data." },
  { name: "Field Officers", role: "Farmer Support", avatar: "🚜", bio: "On-ground team working directly with farmers across all 77 districts of Nepal." },
  { name: "Community Managers", role: "Farmer Outreach", avatar: "🤝", bio: "Bridging technology and tradition — helping farmers onboard and succeed with AI tools." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-950 dark:via-green-950/10 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/25">
                <Sprout className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold text-gray-900 dark:text-white">KRISHI NEPAL HUB AI</div>
                <div className="text-sm text-green-600 dark:text-green-400">Founded by Alin Acharya</div>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              About Our Platform
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              KRISHI NEPAL HUB AI was born from a simple observation: Nepal's farmers work incredibly hard but often lack access to modern technology that could dramatically improve their yields and income. We're changing that with AI.
            </p>
          </div>
        </div>
      </section>

      {/* ===== FOUNDER SECTION ===== */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Award className="w-4 h-4" />
              Founder & CEO
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Meet the Founder
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Founder Card */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 rounded-3xl p-8 text-white shadow-2xl shadow-amber-500/25 overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-xl" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl" />

                <div className="relative">
                  {/* Avatar */}
                  <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl font-extrabold mb-6 shadow-lg border border-white/20">
                    AA
                  </div>

                  <h3 className="text-2xl font-bold mb-1">Alin Acharya</h3>
                  <p className="text-amber-100 font-medium mb-4">Founder & CEO</p>

                  <Quote className="w-8 h-8 text-white/40 mb-3" />
                  <p className="text-white/90 text-sm leading-relaxed mb-6">
                    "I believe technology should serve those who feed the world. Nepal's farmers are the backbone of our nation — they deserve the best AI tools to thrive, not just survive."
                  </p>

                  <div className="space-y-2 text-sm text-white/80">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-white/60" /> Kathmandu, Nepal
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-white/60" /> alin@krishinepal.ai
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-white/60" /> Tech Entrepreneur & Agritech Innovator
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-white/60" /> AI & Agriculture Technology
                    </div>
                  </div>

                  <div className="flex gap-2 mt-5">
                    <a href="#" className="w-9 h-9 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
                      <Share2 className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
                      <Globe className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Details */}
            <div className="lg:col-span-3 space-y-8">
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-amber-500" /> The Visionary Behind KRISHI NEPAL HUB AI
                </h3>
                <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                  <p>
                    <strong className="text-gray-900 dark:text-white">Alin Acharya</strong> is a technology entrepreneur and agritech innovator who founded KRISHI NEPAL HUB AI with a bold vision: to democratize artificial intelligence for Nepal's farming communities.
                  </p>
                  <p>
                    With a deep understanding of both cutting-edge technology and the ground realities of Nepali agriculture, Alin bridges the gap between Silicon Valley innovation and the terraced farms of the Himalayas.
                  </p>
                  <p>
                    Under Alin's leadership, the platform has grown from a simple crop disease detection tool into Nepal's most comprehensive AI agriculture ecosystem — serving thousands of farmers across all 77 districts.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { icon: Users, value: "50,000+", label: "Farmers Empowered" },
                  { icon: Globe, value: "77", label: "Districts Reached" },
                  { icon: Award, value: "97.5%", label: "AI Accuracy" },
                ].map((item, i) => (
                  <div key={i} className="text-center p-5 rounded-2xl bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-800">
                    <item.icon className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</div>
                    <div className="text-xs text-gray-500">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-amber-500" /> A Message from Alin Acharya
                </h3>
                <blockquote className="border-l-4 border-green-500 pl-4 italic text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  "When I traveled across rural Nepal, I saw farmers losing 30-40% of their crops to diseases they couldn't identify. I saw them selling produce below cost because they didn't know market prices. I realized that AI — the same technology powering billion-dollar companies — could solve these problems affordably. That's why KRISHI NEPAL HUB AI exists. We're not just building an app; we're building a movement to make Nepali agriculture globally competitive."
                  <footer className="mt-3 not-italic font-semibold text-gray-900 dark:text-white text-xs">
                    — Alin Acharya, Founder & CEO, KRISHI NEPAL HUB AI
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 card-hover">
                <div className="w-14 h-14 rounded-xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{v.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Team */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  Nepal's agriculture sector employs over 60% of the population but contributes only about 27% to the GDP. Farmers face challenges ranging from crop diseases and unpredictable weather to lack of market access and fair pricing.
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-white">Alin Acharya</strong>, a technology entrepreneur with deep roots in Nepal, saw an opportunity to bridge this gap using artificial intelligence. What started as a simple crop disease detection tool has grown into a comprehensive AI agriculture platform.
                </p>
                <p>
                  Today, KRISHI NEPAL HUB AI serves thousands of farmers across all 77 districts of Nepal, helping them increase yields by an average of 40%, reduce pesticide use, and get better prices for their produce.
                </p>
              </div>
              <Link to="/signup" className="btn-primary inline-flex items-center gap-2 mt-6">
                Join Our Mission <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {team.map((member, i) => (
                <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover">
                  <div className="text-4xl mb-3">{member.avatar}</div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{member.name}</h4>
                  <p className="text-xs text-green-600 dark:text-green-400 mb-2">{member.role}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Join Alin's Mission</h2>
          <p className="text-green-100 mb-8">
            Be part of Nepal's AI agriculture revolution. Together, we can make farming profitable, sustainable, and future-ready.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/signup" className="bg-white text-green-700 px-8 py-3.5 rounded-xl font-semibold hover:bg-green-50 transition-colors shadow-lg">
              Get Started Free
            </Link>
            <Link to="/contact" className="bg-white/20 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-white/30 transition-colors backdrop-blur-sm">
              Contact Alin
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
