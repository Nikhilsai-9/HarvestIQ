"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  Droplets,
  Coins,
  Sprout,
  ShieldCheck,
  Calendar,
} from "lucide-react";

export default function AnalyticsPage() {
  const yieldComparisonData = [
    { strategy: "Conventional Flood", yield: 42.8 },
    { strategy: "Sprinkler System", yield: 45.2 },
    { strategy: "Drip + Precision Fert", yield: 48.4 },
  ];

  const profitComparisonData = [
    { strategy: "Conventional Flood", profit: 144315, cost: 50425 },
    { strategy: "Sprinkler System", profit: 153560, cost: 52100 },
    { strategy: "Drip + Precision Fert", profit: 168904, cost: 51316 },
  ];

  const costBreakdownData = [
    { name: "Fertilizer (₹8,000/ha)", value: 16000 },
    { name: "Labour (₹8,000/ha)", value: 16000 },
    { name: "Irrigation (₹3,000/ha)", value: 6000 },
    { name: "Seed (₹3,500/ha)", value: 7000 },
    { name: "Pesticide & Transport", value: 6316 },
  ];

  const costColors = ["#16a34a", "#0284c7", "#d97706", "#8b5cf6", "#64748b"];

  const waterSavingsData = [
    { month: "Nov", flood: 120, drip: 85 },
    { month: "Dec", flood: 180, drip: 130 },
    { month: "Jan", flood: 220, drip: 160 },
    { month: "Feb", flood: 210, drip: 150 },
    { month: "Mar", flood: 160, drip: 110 },
  ];

  return (
    <AppLayout title="Analytics" subtitle="Financial trajectories, yield forecasts, and input cost structures">
      <div className="space-y-6">

        {/* 4 Summary Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Peak Yield Potential</span>
            <div className="font-display font-extrabold text-2xl text-emerald-700 mt-1">48.4 qt/ha</div>
            <span className="text-xs text-slate-500 mt-1 block">+13.1% higher than baseline</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Production Cost (₹/ha)</span>
            <div className="font-display font-extrabold text-2xl text-slate-900 mt-1">₹25,658 / ha</div>
            <span className="text-xs text-slate-500 mt-1 block">Total for 2.0 ha: ₹51,316</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Gross Margin</span>
            <div className="font-display font-extrabold text-2xl text-emerald-700 mt-1">76.7%</div>
            <span className="text-xs text-slate-500 mt-1 block">Revenue ₹2,20,220 vs Cost ₹51,316</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Seasonal Water Saved</span>
            <div className="font-display font-extrabold text-2xl text-sky-600 mt-1">~255,000 L</div>
            <span className="text-xs text-slate-500 mt-1 block">22% water footprint reduction</span>
          </div>
        </div>

        {/* 4 Analytics Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Yield Comparison */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-emerald-600" />
                  <span>Crop Yield by Farming Strategy (qt/ha)</span>
                </h3>
                <span className="text-xs text-slate-500">Wheat trial in Patiala district</span>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yieldComparisonData}>
                  <XAxis dataKey="strategy" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 60]} />
                  <Tooltip />
                  <Bar dataKey="yield" name="Yield (qt/ha)" fill="#16a34a" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Net Profit vs Cost */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Coins className="w-4 h-4 text-emerald-600" />
                  <span>Profit &amp; Cost Structure Comparison (₹)</span>
                </h3>
                <span className="text-xs text-slate-500">Total farm financial outcome</span>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={profitComparisonData}>
                  <XAxis dataKey="strategy" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey="profit" name="Net Profit (₹)" fill="#16a34a" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="cost" name="Production Cost (₹)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Cost Structure Donut */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>Production Expense Breakdown (₹)</span>
                </h3>
                <span className="text-xs text-slate-500">Itemized seasonal input expenses</span>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={costBreakdownData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                  >
                    {costBreakdownData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={costColors[index % costColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 4: Monthly Water Consumption */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-sky-500" />
                  <span>Monthly Water Consumption (m³/ha)</span>
                </h3>
                <span className="text-xs text-slate-500">Flood vs Drip monthly requirement</span>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={waterSavingsData}>
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey="flood" name="Flood (m³/ha)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="drip" name="Drip System (m³/ha)" fill="#0284c7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
