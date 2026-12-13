import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Scan, MessageCircle, CloudSun,
  TrendingUp, Calendar, Settings, Bell, LogOut,
  User, Menu, Sprout, Camera,
  FileText, CreditCard, CheckCircle, FlaskConical, Calculator
} from "lucide-react";
import { cn } from "../utils/cn";
import { useAuth } from "../contexts/AuthContext";
import WeatherAdvisor from "../tools/WeatherAdvisor";
import MarketDashboard from "../tools/MarketDashboard";
import CropCalendarGenerator from "../tools/CropCalendarGenerator";
import FertilizerAdvisor from "../tools/FertilizerAdvisor";
import ProfitCalculator from "../tools/ProfitCalculator";

const sidebarLinks = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "disease-reports", label: "Disease Reports", icon: Scan },
  { id: "chat-history", label: "Chat History", icon: MessageCircle },
  { id: "weather-alerts", label: "Weather Alerts", icon: CloudSun },
  { id: "market-data", label: "Market Prices", icon: TrendingUp },
  { id: "calendar", label: "Crop Calendar", icon: Calendar },
  { id: "fertilizer", label: "Fertilizer Plan", icon: FlaskConical },
  { id: "profit", label: "Profit Calculator", icon: Calculator },
  { id: "profile", label: "Profile", icon: User },
  { id: "subscription", label: "My Access", icon: CreditCard },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:sticky top-0 left-0 h-screen w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-50 transition-transform lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-900 dark:text-white leading-tight">KRISHI NEPAL</div>
              <div className="text-[10px] font-semibold text-green-600 leading-tight">HUB AI</div>
            </div>
          </Link>
        </div>
        <nav className="p-3 space-y-1">
          {sidebarLinks.map(link => (
            <button
              key={link.id}
              onClick={() => { setActiveTab(link.id); setSidebarOpen(false); }}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left",
                activeTab === link.id
                  ? "bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
              )}
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-200 dark:border-gray-800">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950 transition-colors">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 ml-auto">
              <button className="relative p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
              </button>
              <div className="flex items-center gap-2 pl-2 border-l border-gray-200 dark:border-gray-800">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-sm font-bold">
                  {user?.avatar || "U"}
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{user?.fullName || "User"}</div>
                  <div className="text-xs text-green-600 dark:text-green-400 font-medium">Free · Full access</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          {activeTab === "overview" && <DashboardOverview />}
          {activeTab === "disease-reports" && <DiseaseReports />}
          {activeTab === "chat-history" && <ChatHistory />}
          {activeTab === "weather-alerts" && <WeatherAlerts />}
          {activeTab === "market-data" && <MarketData />}
          {activeTab === "calendar" && <CropCalendar />}
          {activeTab === "fertilizer" && <FertilizerTab />}
          {activeTab === "profit" && <ProfitTab />}
          {activeTab === "profile" && <ProfileSection />}
          {activeTab === "subscription" && <SubscriptionSection />}
          {activeTab === "settings" && <SettingsSection />}
        </div>
      </div>
    </div>
  );
}

function DashboardOverview() {
  const { user } = useAuth();
  const cards = [
    { label: "Disease Scans", value: "23", icon: Scan, color: "from-red-500 to-rose-600", bg: "bg-red-50 dark:bg-red-950/30" },
    { label: "Chat Sessions", value: "47", icon: MessageCircle, color: "from-blue-500 to-indigo-600", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { label: "Weather Alerts", value: "12", icon: CloudSun, color: "from-cyan-500 to-blue-600", bg: "bg-cyan-50 dark:bg-cyan-950/30" },
    { label: "Market Checks", value: "89", icon: TrendingUp, color: "from-teal-500 to-green-600", bg: "bg-teal-50 dark:bg-teal-950/30" },
  ];

  const recentActivity = [
    { type: "scan", text: "Crop disease scan completed - Late Blight detected", time: "2 hours ago", icon: Camera },
    { type: "chat", text: "Chat session: Fertilizer recommendations for rice", time: "5 hours ago", icon: MessageCircle },
    { type: "alert", text: "Weather alert: Heavy rainfall expected tomorrow", time: "1 day ago", icon: CloudSun },
    { type: "report", text: "Monthly farm report generated", time: "2 days ago", icon: FileText },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.fullName?.split(" ")[0] || "Farmer"}! 👋
        </h1>
        <p className="text-gray-500 mt-1">Here's your farming activity summary</p>
      </div>

      {!user && (
        <div className="rounded-xl border border-green-200 dark:border-green-900/50 bg-green-50 dark:bg-green-950/30 p-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <p className="text-sm text-green-900 dark:text-green-200 flex-1">
            You're using the platform without an account — every tool is fully available. Create a free account to save your disease reports, chat history and profit records.
          </p>
          <Link to="/signup" className="btn-primary text-sm py-2 px-4 whitespace-nowrap text-center">Create free account</Link>
        </div>
      )}

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 text-${card.color.split('-')[1]}-600 dark:text-${card.color.split('-')[1]}-400`} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{card.value}</div>
            <div className="text-sm text-gray-500">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {recentActivity.map((activity, i) => (
            <div key={i} className="flex items-start gap-3 p-4">
              <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                <activity.icon className="w-4 h-4 text-gray-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 dark:text-white">{activity.text}</p>
                <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DiseaseReports() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Disease Reports</h1>
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">
        <div className="text-center py-12">
          <Scan className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No disease reports yet</h3>
          <p className="text-gray-500 mb-4">Start by scanning your crops for diseases</p>
          <Link to="/tools/crop-disease" className="btn-primary inline-flex items-center gap-2 text-sm">
            <Camera className="w-4 h-4" /> Scan Crop Now
          </Link>
        </div>
      </div>
    </div>
  );
}

function ChatHistory() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Chat History</h1>
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">
        <div className="text-center py-12">
          <MessageCircle className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No conversations yet</h3>
          <p className="text-gray-500 mb-4">Chat with our AI Krishi assistant</p>
          <Link to="/tools/krishi-chatbot" className="btn-primary inline-flex items-center gap-2 text-sm">
            <MessageCircle className="w-4 h-4" /> Start Chat
          </Link>
        </div>
      </div>
    </div>
  );
}

function WeatherAlerts() {
  return (
    <div>
      <h1 className="display text-2xl font-bold text-gray-900 dark:text-white mb-6">Weather Alerts</h1>
      <WeatherAdvisor />
    </div>
  );
}

function MarketData() {
  return (
    <div>
      <h1 className="display text-2xl font-bold text-gray-900 dark:text-white mb-6">Market Prices</h1>
      <MarketDashboard />
    </div>
  );
}

function CropCalendar() {
  return (
    <div>
      <h1 className="display text-2xl font-bold text-gray-900 dark:text-white mb-6">Crop Calendar</h1>
      <CropCalendarGenerator />
    </div>
  );
}

function FertilizerTab() {
  return (
    <div>
      <h1 className="display text-2xl font-bold text-gray-900 dark:text-white mb-6">Fertilizer Plan</h1>
      <FertilizerAdvisor />
    </div>
  );
}

function ProfitTab() {
  return (
    <div>
      <h1 className="display text-2xl font-bold text-gray-900 dark:text-white mb-6">Profit Calculator</h1>
      <ProfitCalculator />
    </div>
  );
}

function ProfileSection() {
  const { user } = useAuth();
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile</h1>
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow">
            {user?.avatar || "U"}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{user?.fullName || "User"}</h2>
            <p className="text-sm text-gray-500">{user?.email || ""}</p>
            <span className="inline-block mt-1 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300">
              Free · Full access
            </span>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: "Full Name", value: user?.fullName || "-" },
            { label: "Email", value: user?.email || "-" },
            { label: "Phone", value: user?.phone || "-" },
            { label: "Location", value: user?.location || "Nepal" },
            { label: "Farm Size", value: user?.farmSize ? `${user.farmSize} ${user.farmSizeUnit || ""}` : "-" },
            { label: "Primary Crop", value: user?.primaryCrop || "-" },
          ].map((field, i) => (
            <div key={i}>
              <label className="text-xs text-gray-500">{field.label}</label>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{field.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SubscriptionSection() {
  const included = [
    "Unlimited AI disease scans",
    "Unlimited chatbot questions + voice input",
    "Fertilizer plans for all 22 crops",
    "7-day forecasts for 30 districts",
    "Livestock health assistant + records",
    "Crop calendar generator",
    "Farm profit calculator",
    "All 39 market prices from 15 markets",
  ];

  return (
    <div className="space-y-6">
      <h1 className="display text-2xl font-bold text-gray-900 dark:text-white">Your Access</h1>

      <div className="rounded-xl bg-gradient-to-br from-green-700 via-emerald-700 to-teal-800 text-white p-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-green-200">Current plan</div>
            <h2 className="display text-3xl font-extrabold mt-1">Free — Fully Unlocked</h2>
            <p className="text-sm text-green-100 mt-2 max-w-md">
              You have complete access to every AI tool with no usage limits and no expiry. Nothing to upgrade, nothing to pay.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Everything included</h3>
        <ul className="grid sm:grid-cols-2 gap-2.5">
          {included.map(f => (
            <li key={f} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SettingsSection() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h1>
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-6 space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Notifications</h3>
          {["Weather alerts", "Market price updates", "Disease outbreak warnings", "Weekly farm tips"].map((setting, i) => (
            <label key={i} className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">{setting}</span>
              <input type="checkbox" defaultChecked className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
            </label>
          ))}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Language Preference</h3>
          <select className="input-field max-w-xs">
            <option>English</option>
            <option>नेपाली</option>
          </select>
        </div>
      </div>
    </div>
  );
}
