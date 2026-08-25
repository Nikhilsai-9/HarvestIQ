"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import {
  MapPin,
  Sparkles,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();
  const [farmData, setFarmData] = useState({
    location: "Patiala, Punjab",
    crop: "Wheat (Rabi)",
    area: "2.0 hectares",
    soil: "Loamy Soil",
    irrigation: "Drip Irrigation",
  });

  const [recommendation] = useState({
    strategyName: "Drip Irrigation + Precision Nitrogen",
    expectedProfit: "₹1,68,904",
    netAdvantage: "+₹24,589",
    expectedYield: "48.4 qt/ha",
    waterSaved: "+22.0%",
    riskLevel: "Low (0.0%)",
    rationale:
      "Precision drip irrigation prevents vegetative water stress during critical root initiation, maximizing nitrogen efficiency and protecting farm profit against rainfall deficits.",
  });

  useEffect(() => {
    const saved = localStorage.getItem("harvestiq_farm_profile");
    if (saved) {
      try {
        const d = JSON.parse(saved);
        setFarmData({
          location: d.location || "Patiala, Punjab",
          crop: `${d.crop ? d.crop.charAt(0).toUpperCase() + d.crop.slice(1) : "Wheat"} (Rabi)`,
          area: d.area ? `${d.area} hectares` : "2.0 hectares",
          soil: d.soil ? d.soil.replace("_", " ").toUpperCase() : "Loamy Soil",
          irrigation: d.irrigation ? (d.irrigation.charAt(0).toUpperCase() + d.irrigation.slice(1)) + " Irrigation" : "Drip Irrigation",
        });
      } catch {}
    }
  }, []);

  const farmerName = user?.name ? user.name.split(" ")[0] : "Nikhil";

  return (
    <AppLayout title="Dashboard">
      <div className="space-y-7 max-w-7xl">
        {/* Top Greeting Header */}
        <div>
          <h1 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Good morning, {farmerName}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Here is what is happening with your farm and seasonal decision intelligence.
          </p>
        </div>

        {/* 1. YOUR FARM OVERVIEW CARD */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs">
          <div className="flex items-center justify-between pb-4 mb-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#0a8053]" />
              <span className="text-xs font-extrabold text-slate-700 tracking-wider uppercase">
                YOUR FARM OVERVIEW
              </span>
            </div>
            <Link
              href="/farm"
              className="text-xs font-bold text-slate-700 hover:text-[#0a8053] flex items-center gap-1 transition"
            >
              <span>Edit Farm Profile</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-1">
            <div>
              <span className="text-xs text-slate-400 block mb-1">Location</span>
              <p className="text-sm font-bold text-slate-900">{farmData.location}</p>
            </div>
            <div>
              <span className="text-xs text-slate-400 block mb-1">Crop &amp; Season</span>
              <p className="text-sm font-bold text-slate-900">{farmData.crop}</p>
            </div>
            <div>
              <span className="text-xs text-slate-400 block mb-1">Land Area</span>
              <p className="text-sm font-bold text-slate-900">{farmData.area}</p>
            </div>
            <div>
              <span className="text-xs text-slate-400 block mb-1">Irrigation &amp; Soil</span>
              <p className="text-sm font-bold text-slate-900">{farmData.irrigation}</p>
            </div>
          </div>
        </div>

        {/* 2. RECOMMENDED ACTION CARD (Light Mint Green Container) */}
        <div className="bg-[#ebf8f2] border border-[#a3e6cb] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0a8053] text-white text-xs font-bold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
              <span>Recommended Action</span>
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#0a8053]">
              Net Advantage: {recommendation.netAdvantage}
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {recommendation.strategyName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
              {recommendation.rationale}
            </p>
          </div>

          {/* 4 White Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
            <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-2xs">
              <span className="text-xs text-slate-400 block">Expected Profit</span>
              <p className="text-xl font-extrabold text-[#0a8053] mt-1">
                {recommendation.expectedProfit}
              </p>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-2xs">
              <span className="text-xs text-slate-400 block">Expected Yield</span>
              <p className="text-xl font-extrabold text-slate-900 mt-1">
                {recommendation.expectedYield}
              </p>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-2xs">
              <span className="text-xs text-slate-400 block">Water Saved</span>
              <p className="text-xl font-extrabold text-[#0a8053] mt-1">
                {recommendation.waterSaved}
              </p>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-2xs">
              <span className="text-xs text-slate-400 block">Risk of Loss</span>
              <p className="text-xl font-extrabold text-[#0a8053] mt-1">
                {recommendation.riskLevel}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/simulator"
              className="bg-[#0a8053] hover:bg-[#086c46] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl inline-flex items-center gap-2 shadow-xs transition cursor-pointer"
            >
              <span>View Full Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 3. QUICK ACTIONS */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            QUICK ACTIONS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/simulator"
              className="bg-white border border-slate-200/90 rounded-2xl p-4 hover:border-emerald-500 hover:shadow-2xs transition group flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-[#0a8053] transition">
                  Run Simulation
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Test weather &amp; price changes
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0a8053] transition" />
            </Link>

            <Link
              href="/farm"
              className="bg-white border border-slate-200/90 rounded-2xl p-4 hover:border-emerald-500 hover:shadow-2xs transition group flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-[#0a8053] transition">
                  My Farm
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Update crop &amp; location
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0a8053] transition" />
            </Link>

            <Link
              href="/assistant"
              className="bg-white border border-slate-200/90 rounded-2xl p-4 hover:border-emerald-500 hover:shadow-2xs transition group flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-[#0a8053] transition">
                  Ask HarvestIQ
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Multilingual agricultural advice
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0a8053] transition" />
            </Link>

            <Link
              href="/analytics"
              className="bg-white border border-slate-200/90 rounded-2xl p-4 hover:border-emerald-500 hover:shadow-2xs transition group flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-[#0a8053] transition">
                  View Analytics
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Financial &amp; yield trends
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0a8053] transition" />
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
