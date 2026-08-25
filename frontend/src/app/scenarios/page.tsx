"use client";

import React from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import { GitCompare, CheckCircle2, PlayCircle, Award, Droplets, TrendingUp, ArrowRight } from "lucide-react";

export default function ScenariosPage() {
  const scenarios = [
    {
      id: "sc-b",
      name: "Scenario B — Drip + Precision Fertilizer",
      tag: "Recommended Winner",
      tagColor: "bg-emerald-600 text-white",
      irrigation: "Drip Irrigation",
      fertilizer: "140 kg/ha (Precision)",
      yield: "48.4 qt/ha",
      totalHarvest: "96.8 quintals",
      revenue: "₹2,20,220",
      cost: "₹51,316",
      profit: "₹1,68,904",
      waterEfficiency: "+22.0%",
      risk: "0.0% (Low)",
      highlight: true,
    },
    {
      id: "sc-a",
      name: "Scenario A — Conventional Flood Irrigation",
      tag: "Current Baseline",
      tagColor: "bg-slate-200 text-slate-700",
      irrigation: "Flood / Furrow",
      fertilizer: "100 kg/ha (Standard)",
      yield: "42.8 qt/ha",
      totalHarvest: "85.6 quintals",
      revenue: "₹1,94,740",
      cost: "₹50,425",
      profit: "₹1,44,315",
      waterEfficiency: "0.0% (Baseline)",
      risk: "0.0% (Low)",
      highlight: false,
    },
    {
      id: "sc-c",
      name: "Scenario C — Sprinkler + Balanced Nutrients",
      tag: "Alternative Strategy",
      tagColor: "bg-sky-100 text-sky-800",
      irrigation: "Sprinkler Irrigation",
      fertilizer: "120 kg/ha",
      yield: "45.2 qt/ha",
      totalHarvest: "90.4 quintals",
      revenue: "₹2,05,660",
      cost: "₹52,100",
      profit: "₹1,53,560",
      waterEfficiency: "+12.0%",
      risk: "0.0% (Low)",
      highlight: false,
    },
  ];

  return (
    <AppLayout title="Scenarios" subtitle="Compare candidate farming strategies and management trade-offs">
      <div className="space-y-6">
        <div className="flex justify-end">
          <Link
            href="/simulator"
            className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xs transition inline-flex items-center gap-2"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Create New Scenario</span>
          </Link>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scenarios.map((sc) => (
            <div
              key={sc.id}
              className={`rounded-2xl p-6 transition flex flex-col justify-between ${
                sc.highlight
                  ? "bg-emerald-50/70 border-2 border-emerald-500 shadow-md ring-2 ring-emerald-500/10"
                  : "bg-white border border-slate-200 shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${sc.tagColor}`}>
                    {sc.tag}
                  </span>
                  {sc.highlight && <Award className="w-5 h-5 text-emerald-600" />}
                </div>

                <h2 className="font-display font-extrabold text-lg text-slate-900 mb-4">{sc.name}</h2>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                    <span className="text-slate-500 font-medium">Irrigation Method:</span>
                    <strong className="text-slate-900">{sc.irrigation}</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                    <span className="text-slate-500 font-medium">Fertilizer Rate:</span>
                    <strong className="text-slate-900">{sc.fertilizer}</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                    <span className="text-slate-500 font-medium">Expected Yield:</span>
                    <strong className="text-slate-900 font-bold">{sc.yield}</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                    <span className="text-slate-500 font-medium">Gross Revenue:</span>
                    <strong className="text-slate-900 font-bold">{sc.revenue}</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                    <span className="text-slate-500 font-medium">Production Cost:</span>
                    <strong className="text-slate-900 font-bold">{sc.cost}</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                    <span className="text-slate-500 font-medium">Water Efficiency:</span>
                    <strong className="text-emerald-700 font-bold">{sc.waterEfficiency}</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200/70">
                    <span className="text-slate-500 font-medium">Downside Risk:</span>
                    <strong className="text-emerald-600 font-bold">{sc.risk}</strong>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80">
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-xs font-semibold text-slate-500">Expected Net Profit:</span>
                  <span
                    className={`font-display font-extrabold text-xl ${
                      sc.highlight ? "text-emerald-700" : "text-slate-900"
                    }`}
                  >
                    {sc.profit}
                  </span>
                </div>

                <Link
                  href="/simulator"
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${
                    sc.highlight
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  <span>Test in Simulator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
