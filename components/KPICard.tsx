"use client";

type Props = {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ReactNode;
  gradient: string;
};

export default function KPICard({ title, value, change, positive, icon, gradient }: Props) {
  return (
    <div className={`rounded-2xl p-5 ${gradient} relative overflow-hidden`}>
      {/* Background glow */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white opacity-10" />

      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-sm font-medium text-white/70">{title}</p>
          <p className="text-3xl font-bold text-white mt-1">{value}</p>
          <p className={`text-xs mt-2 font-semibold ${positive ? "text-white/90" : "text-red-200"}`}>
            {positive ? "▲" : "▼"} {change} vs last year
          </p>
        </div>
        <div className="p-2.5 bg-white/20 rounded-xl">
          {icon}
        </div>
      </div>
    </div>
  );
}
