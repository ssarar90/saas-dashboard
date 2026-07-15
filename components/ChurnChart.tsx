"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { churnData } from "@/lib/data";

export default function ChurnChart() {
  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-800 p-5">
      <h2 className="text-sm font-semibold text-gray-300 mb-1">Churn Rate</h2>
      <p className="text-xs text-gray-500 mb-4">Monthly customer churn % · trending down</p>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={churnData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} tickLine={false} axisLine={false} interval={5} />
          <YAxis
            tickFormatter={(v) => `${v}%`}
            tick={{ fontSize: 11, fill: "#6b7280" }}
            tickLine={false}
            axisLine={false}
            width={40}
            domain={[0, 5]}
          />
          <Tooltip
            formatter={(v: number) => [`${v}%`, "Churn Rate"]}
            contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: "#9ca3af" }}
          />
          <ReferenceLine y={2} stroke="#374151" strokeDasharray="4 4" label={{ value: "2% target", fill: "#6b7280", fontSize: 11 }} />
          <Line type="monotone" dataKey="churnRate" stroke="#f43f5e" strokeWidth={2.5} dot={false} activeDot={{ r: 4, fill: "#f43f5e" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
