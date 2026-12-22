import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, subtitle, trend, icon: Icon }) {
  return (
    <div className="bg-[#17171a] border border-[#26262b] rounded-xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#71717a] uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-bold text-[#ffffff]">{value}</p>
          {subtitle && <p className="text-xs text-[#a1a1aa] mt-0.5">{subtitle}</p>}
        </div>
        {Icon && <Icon size={24} className="text-[#a1a1aa]" />}
      </div>
      {trend !== undefined && (
        <div className="mt-3 flex items-center gap-1.5">
          {trend > 0 ? (
            <span className="flex items-center gap-1 text-xs text-[#22c55e]">
              <TrendingUp size={12} />
              +{trend}%
            </span>
          ) : trend < 0 ? (
            <span className="flex items-center gap-1 text-xs text-[#ef4444]">
              <TrendingDown size={12} />
              {trend}%
            </span>
          ) : (
            <span className="text-xs text-[#a1a1aa]">0%</span>
          )}
        </div>
      )}
    </div>
  );
}
