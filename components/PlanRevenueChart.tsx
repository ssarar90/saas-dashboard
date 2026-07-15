"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { planRevenue } from "@/lib/data";

export default function PlanRevenueChart() {
  const total = planRevenue.reduce((s, p) => s + p.mrr, 0);

  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-800 p-5">
      <h2 className="text-sm font-semibold text-gray-300 mb-1">MRR by Plan</h2>
      <p className="text-xs text-gray-500 mb-2">
        ${total.toLocaleString()} total · {planRevenue.reduce((s, p) => s + p.customers, 0)} customers
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={planRevenue}
            dataKey="mrr"
            nameKey="plan"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
          >
            {planRevenue.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(v: number, name: string) => [`$${v.toLocaleString()}`, name]}
            contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, fontSize: 12 }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => {
              const p = planRevenue.find((d) => d.plan === value);
              return `${value} (${p ? ((p.mrr / total) * 100).toFixed(0) : 0}%)`;
            }}
            wrapperStyle={{ fontSize: 12, color: "#9ca3af" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
