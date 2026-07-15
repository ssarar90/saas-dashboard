import { DollarSign, Users, TrendingDown, Zap } from "lucide-react";
import KPICard from "@/components/KPICard";
import MRRChart from "@/components/MRRChart";
import ChurnChart from "@/components/ChurnChart";
import SignupsChart from "@/components/SignupsChart";
import PlanRevenueChart from "@/components/PlanRevenueChart";
import { kpis, planRevenue } from "@/lib/data";

const fmt = (n: number) =>
  n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n}`;

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 p-6">
      {/* ── Header ───────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                S
              </div>
              <span className="text-white font-semibold text-lg">SaaSly</span>
              <span className="text-xs bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full font-medium">Beta</span>
            </div>
            <p className="text-gray-500 text-sm">Growth metrics · Jan 2023 – Dec 2024</p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            Live Data
          </div>
        </div>

        {/* ── KPI Cards ────────────────────────────────────────── */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <KPICard
            title="Monthly Recurring Revenue"
            value={fmt(kpis.mrr)}
            change={`${kpis.mrrGrowth}%`}
            positive
            icon={<DollarSign className="w-5 h-5 text-white" />}
            gradient="bg-gradient-to-br from-indigo-600 to-indigo-800"
          />
          <KPICard
            title="Active Users"
            value={kpis.activeUsers.toLocaleString()}
            change={`${kpis.activeUsersGrowth}%`}
            positive
            icon={<Users className="w-5 h-5 text-white" />}
            gradient="bg-gradient-to-br from-amber-500 to-orange-600"
          />
          <KPICard
            title="Churn Rate"
            value={`${kpis.churnRate}%`}
            change={`${Math.abs(kpis.churnDelta)}%`}
            positive
            icon={<TrendingDown className="w-5 h-5 text-white" />}
            gradient="bg-gradient-to-br from-emerald-600 to-teal-700"
          />
          <KPICard
            title="Trial → Paid"
            value={`${kpis.trialConversion}%`}
            change={`${kpis.conversionDelta}%`}
            positive
            icon={<Zap className="w-5 h-5 text-white" />}
            gradient="bg-gradient-to-br from-pink-600 to-rose-700"
          />
        </div>

        {/* ── MRR Chart — full width ───────────────────────────── */}
        <div className="mb-4">
          <MRRChart />
        </div>

        {/* ── Churn + Plan Revenue ─────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <ChurnChart />
          <PlanRevenueChart />
        </div>

        {/* ── Signups vs Cancellations ─────────────────────────── */}
        <div className="mb-4">
          <SignupsChart />
        </div>

        {/* ── Plan Breakdown Table ─────────────────────────────── */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-5">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">Plan Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-800">
                  <th className="pb-2 font-medium text-gray-500 pr-6">Plan</th>
                  <th className="pb-2 font-medium text-gray-500 text-right pr-6">Customers</th>
                  <th className="pb-2 font-medium text-gray-500 text-right pr-6">MRR</th>
                  <th className="pb-2 font-medium text-gray-500 text-right pr-6">Avg / Customer</th>
                  <th className="pb-2 font-medium text-gray-500 text-right">% of MRR</th>
                </tr>
              </thead>
              <tbody>
                {planRevenue.map((p) => {
                  const total = planRevenue.reduce((s, x) => s + x.mrr, 0);
                  return (
                    <tr key={p.plan} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                      <td className="py-3 pr-6">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                          <span className="font-medium text-white">{p.plan}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-6 text-right text-gray-400">{p.customers}</td>
                      <td className="py-3 pr-6 text-right font-semibold text-white">${p.mrr.toLocaleString()}</td>
                      <td className="py-3 pr-6 text-right text-gray-400">${Math.round(p.mrr / p.customers).toLocaleString()}</td>
                      <td className="py-3 text-right">
                        <span className="font-semibold" style={{ color: p.color }}>
                          {((p.mrr / total) * 100).toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
