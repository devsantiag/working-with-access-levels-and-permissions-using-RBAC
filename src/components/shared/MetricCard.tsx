import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";

type MetricCardProps = {
  label: string;
  value: string;
  change: string;
  comparison: string;
  icon: LucideIcon;
  iconClassName: string;
  isPositive?: boolean;
};

export default function MetricCard({
  change,
  comparison,
  icon: Icon,
  iconClassName,
  isPositive = true,
  label,
  value,
}: MetricCardProps) {
  const TrendIcon = isPositive ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        <span
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-xl",
            iconClassName,
          )}
        >
          <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-xs">
        <span
          className={cn(
            "inline-flex items-center gap-0.5 font-semibold",
            isPositive ? "text-emerald-600" : "text-rose-600",
          )}
        >
          <TrendIcon aria-hidden="true" size={14} />
          {change}
        </span>
        <span className="text-slate-400">{comparison}</span>
      </div>
    </article>
  );
}
