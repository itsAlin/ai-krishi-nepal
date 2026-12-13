import { TrendingUp, TrendingDown, Minus, ArrowRight, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ALL } from "../tools/MarketDashboard";
import { cn } from "../utils/cn";

const MARKETS = ["All Markets", ...Array.from(new Set(ALL.map(c => c.market)))].sort();

export default function MarketPriceWidget() {
  const [selectedMarket, setSelectedMarket] = useState("All Markets");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = ALL.filter(
    item =>
      (selectedMarket === "All Markets" || item.market === selectedMarket) &&
      (item.crop.toLowerCase().includes(searchTerm.toLowerCase()) || item.ne.includes(searchTerm))
  ).slice(0, 8);

  return (
    <div className="tool-panel overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between gap-4">
        <div>
          <h3 className="display font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-600" />
            Live Market Prices
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Updated {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {ALL.length} crops · {MARKETS.length - 1} markets
          </p>
        </div>
        <button className="flex items-center gap-1.5 text-xs font-semibold text-green-600 dark:text-green-400 hover:underline flex-shrink-0">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row gap-2.5">
        <select
          value={selectedMarket}
          onChange={e => setSelectedMarket(e.target.value)}
          className="tool-select sm:w-44"
        >
          {MARKETS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <input
          type="text"
          placeholder="Search crop…"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="tool-input flex-1"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
              <th className="text-left px-4 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Crop</th>
              <th className="text-left px-4 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Market</th>
              <th className="text-right px-4 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">Price</th>
              <th className="text-right px-4 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider">24h</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
            {filtered.map(item => (
              <tr key={item.crop} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <td className="px-4 py-2.5">
                  <span className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                    <span className="text-base leading-none">{item.emoji}</span>
                    <span>
                      {item.crop}
                      <span className="block text-[10px] text-gray-400 font-normal">{item.ne}</span>
                    </span>
                  </span>
                </td>
                <td className="px-4 py-2.5 text-xs text-gray-500">{item.market}</td>
                <td className="px-4 py-2.5 text-right font-semibold text-gray-900 dark:text-white tabular-nums text-xs">
                  Rs {item.price.toLocaleString("en-IN")}
                  <span className="text-gray-400 font-normal">/{item.unit}</span>
                </td>
                <td className="px-4 py-2.5 text-right">
                  <span className={cn(
                    "inline-flex items-center gap-1 font-semibold text-xs tabular-nums",
                    item.change > 0 ? "text-green-600" : item.change < 0 ? "text-red-600" : "text-gray-400"
                  )}>
                    {item.change > 0 ? <TrendingUp className="w-3.5 h-3.5" /> :
                     item.change < 0 ? <TrendingDown className="w-3.5 h-3.5" /> :
                     <Minus className="w-3.5 h-3.5" />}
                    {item.change > 0 ? "+" : ""}{item.change}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="p-8 text-center text-sm text-gray-400">No crops match that search.</p>
        )}
      </div>

      <Link
        to="/tools/market-prices"
        className="p-3.5 border-t border-gray-100 dark:border-gray-800 text-center text-sm font-semibold text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/30 transition-colors flex items-center justify-center gap-1.5"
      >
        Open full dashboard with 30-day trends <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
