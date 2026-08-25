"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import LocationModal from "@/components/LocationModal";
import {
  MapPin,
  Sprout,
  Droplets,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  PlayCircle,
  Sparkles,
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [showLocationModal, setShowLocationModal] = useState(false);

  const [farmData, setFarmData] = useState({
    location: "Patiala, Punjab, India",
    crop: "Wheat (Rabi)",
    area: "2.0 Hectares",
    soil: "Loamy Soil",
    irrigation: "Drip Irrigation",
  });

  const [recommendation, setRecommendation] = useState({
    strategyName: "Drip Irrigation + Precision Nitrogen",
    expectedProfit: "₹1,68,904",
    netAdvantage: "+₹24,589",
    expectedYield: "48.4 qt/ha",
    waterSaved: "+22.0%",
    riskLevel: "Low (0.0%)",
    rationale:
      "Precision drip irrigation prevents vegetative water stress during critical root initiation, maximizing nitrogen efficiency and protecting farm profit against rainfall deficits.",
  });

  const loadFarmInfo = () => {
    // 1. Check saved location
    const locSaved = localStorage.getItem("harvestiq_farm_location");
    let detectedLocation = "Patiala, Punjab, India";
    if (locSaved) {
      try {
        const l = JSON.parse(locSaved);
        if (l.location) detectedLocation = l.location;
      } catch {}
    }

    // 2. Check saved farm profile
    const savedProfile = localStorage.getItem("harvestiq_farm_profile");
    if (savedProfile) {
      try {
        const d = JSON.parse(savedProfile);
        setFarmData({
          location: d.location || detectedLocation,
          crop: `${d.crop ? d.crop.charAt(0).toUpperCase() + d.crop.slice(1) : "Wheat"} (Rabi)`,
          area: d.area ? `${d.area} Hectares` : "2.0 Hectares",
          soil: d.soil ? d.soil.replace("_", " ").toUpperCase() : "Loamy Soil",
          irrigation: d.irrigation ? d.irrigation.toUpperCase() : "Drip Irrigation",
        });
        return;
      } catch {}
    }

    setFarmData((prev) => ({
      ...prev,
      location: detectedLocation,
    }));
  };

  useEffect(() => {
    loadFarmInfo();
  }, []);

  const handleLocationUpdated = (newLoc: string) => {
    setFarmData((prev) => ({
      ...prev,
      location: newLoc,
    }));
    setShowLocationModal(false);
  };

  const farmerName = user?.name ? user.name.split(" ")[0] : "Farmer";

  return (
    <AppLayout title={t("dash_title", "Farmer Dashboard")}>
      <LocationModal
        isOpen={showLocationModal}
        onClose={() => setShowLocationModal(false)}
        onLocationSet={handleLocationUpdated}
      />

      <div className="space-y-6 max-w-6xl">
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
              {t("dash_welcome", "Welcome back")}, {farmerName}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Seasonal decision intelligence, biophysical yield physics, and downside risk models.
            </p>
          </div>
        </div>

        {/* 1. Farm Overview Summary Cards */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-600" />
              <span>{t("dash_farm_summary", "Farm Overview")}</span>
            </h2>
            <button
              onClick={() => setShowLocationModal(true)}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200/70 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t("dash_update_location", "Update Location")}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Location */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  {t("dash_location_label", "Farm Location")}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900 truncate" title={farmData.location}>
                {farmData.location}
              </p>
            </div>

            {/* Active Crop */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Sprout className="w-4 h-4 text-emerald-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  {t("dash_crop_label", "Active Crop")}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900">{farmData.crop}</p>
            </div>

            {/* Field Area */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <span className="text-xs font-bold text-emerald-600">HA</span>
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  {t("dash_area_label", "Field Area")}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900">{farmData.area}</p>
            </div>

            {/* Irrigation System */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Droplets className="w-4 h-4 text-sky-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  {t("dash_irrigation_label", "Irrigation System")}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900">{farmData.irrigation}</p>
            </div>
          </div>
        </div>

        {/* 2. Recommended Action Hero Card */}
        <div className="bg-emerald-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800 text-emerald-200 text-xs font-semibold border border-emerald-700">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t("dash_recommended_action", "Recommended Action for Your Farm")}</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {t("dash_adopt_strategy", "Adopt Drip Irrigation + Split Nutrient Schedule")}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 max-w-3xl leading-relaxed">
                {recommendation.rationale}
              </p>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-emerald-800/80">
              <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-800">
                <span className="text-[11px] text-emerald-300 block">Expected Profit</span>
                <span className="text-lg font-extrabold text-white">{recommendation.expectedProfit}</span>
                <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">{recommendation.netAdvantage} vs Flood</span>
              </div>

              <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-800">
                <span className="text-[11px] text-emerald-300 block">Expected Yield</span>
                <span className="text-lg font-extrabold text-white">{recommendation.expectedYield}</span>
                <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">+13.1% higher return</span>
              </div>

              <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-800">
                <span className="text-[11px] text-emerald-300 block">Water Savings</span>
                <span className="text-lg font-extrabold text-white">{recommendation.waterSaved}</span>
                <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">255k Liters conserved</span>
              </div>

              <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-800">
                <span className="text-[11px] text-emerald-300 block">Downside Risk</span>
                <span className="text-lg font-extrabold text-white">{recommendation.riskLevel}</span>
                <span className="text-[10px] text-emerald-400 font-bold block mt-0.5">Zero loss probability</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/simulator"
                className="bg-white hover:bg-emerald-50 text-emerald-900 font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-xs flex items-center gap-1.5"
              >
                <span>{t("dash_run_sim", "Run What-If Simulation")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/decision-table"
                className="bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-emerald-700 transition flex items-center gap-1.5"
              >
                <span>{t("dash_audit_table", "View Decision Table")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3. Quick Actions & Navigation */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            {t("dash_quick_actions", "Quick Actions")}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/simulator"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-600/60 hover:shadow-xs transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <PlayCircle className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                {t("dash_run_sim", "Run Simulation")}
              </h4>
              <p className="text-[11px] text-slate-500 mt-1">
                Test rainfall drops and input cost surges
              </p>
            </Link>

            <Link
              href="/farm"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-600/60 hover:shadow-xs transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <Sprout className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                {t("dash_update_farm", "Farm Profile")}
              </h4>
              <p className="text-[11px] text-slate-500 mt-1">
                Edit soil texture, crop, and irrigation
              </p>
            </Link>

            <Link
              href="/scenarios"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-600/60 hover:shadow-xs transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                {t("dash_view_scenarios", "Compare Scenarios")}
              </h4>
              <p className="text-[11px] text-slate-500 mt-1">
                Evaluate side-by-side strategy returns
              </p>
            </Link>

            <Link
              href="/decision-table"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-600/60 hover:shadow-xs transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">
                {t("dash_audit_table", "Decision Table")}
              </h4>
              <p className="text-[11px] text-slate-500 mt-1">
                Export comprehensive CSV comparison audit
              </p>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
