"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import {
  Sprout,
  Droplets,
  TrendingUp,
  Award,
  ArrowRight,
  ShieldCheck,
  PlayCircle,
  MapPin,
  Sparkles,
  Calendar,
  AlertCircle,
  CheckCircle2,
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

  useEffect(() => {
    // Check saved farm profile
    const saved = localStorage.getItem("harvestiq_farm_profile");
    if (saved) {
      try {
        const d = JSON.parse(saved);
        setFarmData({
          location: d.location || "Patiala, Punjab",
          crop: `${d.crop ? d.crop.charAt(0).toUpperCase() + d.crop.slice(1) : "Wheat"} (Rabi)`,
          area: d.area ? `${d.area} hectares` : "2.0 hectares",
          soil: d.soil ? d.soil.replace("_", " ").toUpperCase() : "Loamy Soil",
          irrigation: d.irrigation ? d.irrigation.toUpperCase() : "Drip Irrigation",
        });
      } catch {}
    }
  }, []);

  const farmerName = user?.name ? user.name.split(" ")[0] : "Farmer";

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Top Greeting & Farm Summary */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full w-fit mb-2 border border-emerald-200">
              <Calendar className="w-3.5 h-3.5" /> Active Rabi Season (2025–26)
            </div>
            <h1 className="font-display font-extrabold text-2xl md:text-3xl text-slate-900 tracking-tight">
              Good morning, {farmerName} 👋
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              Here is your farm's latest health and decision intelligence forecast.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs space-y-1.5 min-w-[260px]">
            <div className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>{farmData.location}</span>
            </div>
            <div className="text-slate-600 flex justify-between">
              <span>Crop &amp; Size:</span>
              <strong className="text-slate-800">{farmData.crop} • {farmData.area}</strong>
            </div>
            <div className="text-slate-600 flex justify-between">
              <span>Soil &amp; Irrigation:</span>
              <strong className="text-slate-800">{farmData.soil} • {farmData.irrigation}</strong>
            </div>
          </div>
        </div>

        {/* Recommended Strategy Banner */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-2xl p-6 md:p-8 text-white shadow-md relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-emerald-700/80 text-emerald-100 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Recommended Action for Your Farm
              </div>
              <h2 className="font-display font-bold text-xl md:text-2xl text-white">
                Adopt Drip Irrigation + Split Nutrient Schedule
              </h2>
              <p className="text-emerald-100/90 text-xs md:text-sm leading-relaxed">
                Precision drip irrigation prevents vegetative water stress during critical crown root initiation, maximizing nitrogen uptake efficiency while conserving up to 255,000 liters of water.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div>
                  <span className="text-xs text-emerald-200 block">Expected Profit:</span>
                  <strong className="text-lg font-bold">₹1,68,904</strong>
                </div>
                <div>
                  <span className="text-xs text-emerald-200 block">Net Advantage:</span>
                  <strong className="text-lg font-bold text-amber-300">+₹24,589</strong>
                </div>
                <div>
                  <span className="text-xs text-emerald-200 block">Downside Risk:</span>
                  <strong className="text-lg font-bold text-emerald-300">0.0% Loss Prob</strong>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                href="/simulator"
                className="bg-white text-emerald-900 hover:bg-emerald-50 px-5 py-3 rounded-xl font-bold text-sm shadow-sm transition flex items-center justify-center gap-2 text-center cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" /> Launch Simulator
              </Link>
              <Link
                href="/scenarios"
                className="bg-white/15 hover:bg-white/25 border border-white/30 text-white px-4 py-3 rounded-xl font-semibold text-sm transition text-center cursor-pointer"
              >
                Why this is recommended →
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Simulation Comparison Preview */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900">Recent Strategy Simulations</h3>
              <p className="text-xs text-slate-500">Side-by-side trial comparison for Patiala trial field</p>
            </div>
            <Link
              href="/decision-table"
              className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
            >
              View Full Comparison Table →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Scenario A Card */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-slate-900">Scenario A — Conventional Flood</span>
                <span className="text-[11px] bg-slate-200 text-slate-700 font-semibold px-2 py-0.5 rounded">Baseline</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs py-2">
                <div>
                  <span className="text-slate-500 block">Yield</span>
                  <strong className="text-slate-900 font-bold">42.8 qt/ha</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Cost</span>
                  <strong className="text-slate-900 font-bold">₹50,713</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Profit</span>
                  <strong className="text-slate-900 font-bold">₹1,44,315</strong>
                </div>
              </div>
              <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" /> Standard flood watering (100 kg/ha fert)
              </div>
            </div>

            {/* Scenario B Card */}
            <div className="border-2 border-emerald-400 rounded-xl p-4 bg-emerald-50/50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-emerald-950">Scenario B — Drip + Precision Fert</span>
                <span className="text-[11px] bg-emerald-600 text-white font-bold px-2 py-0.5 rounded">Winner 🏆</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs py-2">
                <div>
                  <span className="text-emerald-800 block">Yield</span>
                  <strong className="text-emerald-950 font-bold">48.4 qt/ha</strong>
                </div>
                <div>
                  <span className="text-emerald-800 block">Cost</span>
                  <strong className="text-emerald-950 font-bold">₹51,404</strong>
                </div>
                <div>
                  <span className="text-emerald-800 block">Profit</span>
                  <strong className="text-emerald-700 font-extrabold text-sm">₹1,68,904</strong>
                </div>
              </div>
              <div className="text-[11px] text-emerald-800 mt-1 flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> +₹24,589 profit gain • +22% water efficiency
              </div>
            </div>
          </div>
        </div>

        {/* Action triggers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/simulator"
            className="bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-5 shadow-sm transition group flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="bg-emerald-100 text-emerald-800 p-3 rounded-xl">
                <PlayCircle className="w-6 h-6" />
              </div>
              <div>
                <strong className="font-display font-bold text-slate-900 block text-base group-hover:text-emerald-700 transition">
                  Run What-If Test
                </strong>
                <span className="text-xs text-slate-500">Test rainfall drops &amp; price shocks</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition" />
          </Link>

          <Link
            href="/assistant"
            className="bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-5 shadow-sm transition group flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="bg-emerald-100 text-emerald-800 p-3 rounded-xl">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <strong className="font-display font-bold text-slate-900 block text-base group-hover:text-emerald-700 transition">
                  Ask HarvestIQ Voice AI
                </strong>
                <span className="text-xs text-slate-500">Multilingual voice recommendations</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition" />
          </Link>

          <Link
            href="/analytics"
            className="bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-5 shadow-sm transition group flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="bg-emerald-100 text-emerald-800 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <strong className="font-display font-bold text-slate-900 block text-base group-hover:text-emerald-700 transition">
                  Financial &amp; Yield Analytics
                </strong>
                <span className="text-xs text-slate-500">Inspect cost breakdowns &amp; risk</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition" />
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
