"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Download, CheckCircle2 } from "lucide-react";

export default function DecisionTablePage() {
  const [viewMode, setViewMode] = useState<"simple" | "detailed">("simple");

  const simpleRows = [
    {
      metric: "Expected Crop Yield",
      scenarioA: "42.8 qt/ha",
      scenarioB: "48.4 qt/ha",
      advantage: "+5.6 qt/ha (+13.1%)",
      winner: true,
      description: "Harvested crop volume per hectare under tested conditions.",
    },
    {
      metric: "Total Farm Production",
      scenarioA: "85.6 quintals",
      scenarioB: "96.8 quintals",
      advantage: "+11.2 quintals",
      winner: true,
      description: "Total grain volume across your 2.0-hectare field area.",
    },
    {
      metric: "Gross Revenue Realization",
      scenarioA: "₹1,94,740",
      scenarioB: "₹2,20,220",
      advantage: "+₹25,480",
      winner: true,
      description: "Total revenue earned based on MSP rate (₹2,275/qt).",
    },
    {
      metric: "Total Production Expenses",
      scenarioA: "₹50,425",
      scenarioB: "₹51,316",
      advantage: "+₹891 (Slightly higher input)",
      winner: false,
      description: "Fertilizer, seed, labor, irrigation power, and logistics.",
    },
    {
      metric: "Net Farm Profit",
      scenarioA: "₹1,44,315",
      scenarioB: "₹1,68,904",
      advantage: "+₹24,589 (+17.0%)",
      winner: true,
      description: "Take-home farmer profit after subtracting all production costs.",
    },
    {
      metric: "Water Volume Required",
      scenarioA: "1,150,000 Liters",
      scenarioB: "895,000 Liters",
      advantage: "255,000 Liters Saved (22.2%)",
      winner: true,
      description: "Irrigation water consumed over the 135-day crop phenology cycle.",
    },
    {
      metric: "Downside Loss Risk",
      scenarioA: "0.0%",
      scenarioB: "0.0%",
      advantage: "Zero Loss Probability",
      winner: true,
      description: "Probability of failing to recover variable production expenses.",
    },
  ];

  const detailedRows = [
    ...simpleRows,
    {
      metric: "Nitrogen Input Applied",
      scenarioA: "100 kg/ha (Conventional Urea)",
      scenarioB: "140 kg/ha (Split Drip Fertigation)",
      advantage: "+40 kg/ha (+40.0%)",
      winner: true,
      description: "Optimized vegetative split feeding during critical tillering.",
    },
    {
      metric: "Water Productivity Index",
      scenarioA: "0.74 kg grain / m³ water",
      scenarioB: "1.08 kg grain / m³ water",
      advantage: "+0.34 kg/m³ (+45.9%)",
      winner: true,
      description: "Agronomic grain return generated per cubic meter of water applied.",
    },
    {
      metric: "Cost per Quintal Produced",
      scenarioA: "₹589 / qt",
      scenarioB: "₹530 / qt",
      advantage: "-₹59 / qt (-10.0% lower)",
      winner: true,
      description: "Unit cost of production for each harvested quintal.",
    },
  ];

  const activeRows = viewMode === "simple" ? simpleRows : detailedRows;

  const exportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Metric,Scenario A (Conventional),Scenario B (Drip + Precision),Net Advantage,Description\n";

    activeRows.forEach((row) => {
      csvContent += `"${row.metric}","${row.scenarioA}","${row.scenarioB}","${row.advantage}","${row.description}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "HarvestIQ_Decision_Comparison_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppLayout title="Decision Table" subtitle="Comprehensive side-by-side strategy comparison matrix">
      <div className="space-y-6">
        <div className="flex justify-end items-center gap-3">
          {/* View Mode Toggle */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
            <button
              onClick={() => setViewMode("simple")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                viewMode === "simple"
                  ? "bg-white text-emerald-800 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Farmer View
            </button>
            <button
              onClick={() => setViewMode("detailed")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                viewMode === "detailed"
                  ? "bg-white text-emerald-800 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Detailed Audit View
            </button>
          </div>

          {/* Export CSV Button */}
          <button
            onClick={exportCSV}
            className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report (CSV)</span>
          </button>
        </div>

        {/* Table Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 bg-slate-50/80">
                  <th className="py-3.5 px-5">Metric / Dimension</th>
                  <th className="py-3.5 px-5">Scenario A (Conventional Flood)</th>
                  <th className="py-3.5 px-5 bg-emerald-50/70 text-emerald-950">
                    Scenario B (Drip + Precision)
                  </th>
                  <th className="py-3.5 px-5">Net Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`transition hover:bg-slate-50/60 ${
                      row.winner ? "bg-emerald-50/20" : ""
                    }`}
                  >
                    <td className="py-4 px-5">
                      <strong className="text-slate-900 font-bold block">{row.metric}</strong>
                      <span className="text-[11px] text-slate-500 block mt-0.5">{row.description}</span>
                    </td>
                    <td className="py-4 px-5 text-slate-700 font-medium">{row.scenarioA}</td>
                    <td className="py-4 px-5 font-bold text-emerald-950 bg-emerald-50/50">
                      {row.scenarioB}
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${
                          row.winner
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {row.advantage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
