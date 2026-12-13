import { Link } from "react-router-dom";
import { ALL } from "../tools/MarketDashboard";
import { cn } from "../utils/cn";

export default function PriceTicker() {
  // Duplicate the list so the -50% translate loops seamlessly
  const items = [...ALL, ...ALL];

  return (
    <div className="relative bg-gray-900 dark:bg-black text-white overflow-hidden border-b border-gray-800">
      <div className="flex items-stretch">
        {/* Live badge */}
        <Link
          to="/tools/market-prices"
          className="flex-shrink-0 flex items-center gap-2 px-4 bg-green-600 hover:bg-green-500 transition-colors text-[10px] font-bold uppercase tracking-[0.14em] z-10"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
          </span>
          Live Mandi
        </Link>

        {/* Scrolling prices */}
        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-track flex items-center h-9 whitespace-nowrap">
            {items.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 px-3.5 text-[11px] border-r border-gray-800">
                <span className="text-sm leading-none">{c.emoji}</span>
                <span className="text-gray-300">{c.crop}</span>
                <span className="font-bold tabular-nums">Rs {c.price.toLocaleString("en-IN")}</span>
                <span className={cn(
                  "font-semibold tabular-nums",
                  c.change > 0 ? "text-green-400" : c.change < 0 ? "text-red-400" : "text-gray-500"
                )}>
                  {c.change > 0 ? "▲" : c.change < 0 ? "▼" : "—"}{Math.abs(c.change)}%
                </span>
              </span>
            ))}
          </div>

          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-gray-900 dark:from-black to-transparent" />
        </div>
      </div>
    </div>
  );
}
