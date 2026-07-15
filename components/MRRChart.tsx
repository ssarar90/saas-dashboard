"use client";

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { monthlyMRR } from "@/lib/data";

const fmt = (v: number) => `$${(v / 1000).toFixed(0)}k`;

export default function MRRChart() {
  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-800 p-5">
      <h2 className="text-sm font-semibold text-gray-300 mb-1">MRR Growth</h2>
      <p className="text-xs text-gray-500 mb-4">Monthly recurring revenue · 24-month trend</p>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={monthlyMRR} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} tickLine={false} axisLine={false} interval={5} />
          <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: "#6b7280" }} tickLine={false} axisLine={false} width={44} />
          <Tooltip
            formatter={(v: number, name: string) => [`$${v.toLocaleString()}`, name === "mrr" ? "Total MRR" : "New MRR"]}
            contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: "#9ca3af" }}
          />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#9ca3af" }} />
          <Area type="monotone" dataKey="mrr" stroke="#6366f1" strokeWidth={2} fill="url(#mrrGrad)" name="mrr" dot={false} />
          <Area type="monotone" dataKey="newMRR" stroke="#10b981" strokeWidth={2} fill="url(#newGrad)" name="newMRR" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
