"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import { User, MapPin, Globe, Shield, Sprout, Edit3 } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();

  const [farmCount, setFarmCount] = useState(1);
  const [primaryFarm, setPrimaryFarm] = useState({
    location: "Patiala, Punjab",
    crop: "Wheat",
    area: "2.0 hectares",
  });

  useEffect(() => {
    const saved = localStorage.getItem("harvestiq_farm_profile");
    if (saved) {
      try {
        const d = JSON.parse(saved);
        setPrimaryFarm({
          location: d.location || "Patiala, Punjab",
          crop: d.crop ? d.crop.charAt(0).toUpperCase() + d.crop.slice(1) : "Wheat",
          area: d.area ? `${d.area} hectares` : "2.0 hectares",
        });
      } catch {}
    }
  }, []);

  return (
    <AppLayout title="Farmer Profile" subtitle="Your account credentials and agricultural profile">
      <div className="max-w-4xl space-y-6">
        {/* Profile Card */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-6 border-b border-slate-100">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-emerald-500/50"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-2xl">
                {user?.name ? user.name.charAt(0).toUpperCase() : "F"}
              </div>
            )}
            <div className="space-y-1">
              <h2 className="font-display font-bold text-xl text-slate-900">
                {user?.name || "Farmer"}
              </h2>
              <p className="text-xs text-slate-500">{user?.email || "farmer@harvestiq.ai"}</p>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md mt-1">
                <Shield className="w-3 h-3 text-emerald-600" />
                <span>Verified Agricultural User</span>
              </div>
            </div>
          </div>

          {/* Account Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-slate-500 block mb-1">Account Created</span>
              <strong className="text-sm font-bold text-slate-900">Rabi Season 2025–26</strong>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-slate-500 block mb-1">Preferred Language</span>
              <strong className="text-sm font-bold text-slate-900">English (Change in Settings)</strong>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-slate-500 block mb-1">Registered Farms</span>
              <strong className="text-sm font-bold text-slate-900">{farmCount} Primary Farm</strong>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-slate-500 block mb-1">Account Status</span>
              <strong className="text-sm font-bold text-emerald-700">Active &amp; Calibrated</strong>
            </div>
          </div>
        </div>

        {/* Primary Farm Summary */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
              <Sprout className="w-4 h-4 text-emerald-600" />
              <span>Primary Farm Details</span>
            </h3>
            <Link
              href="/farm"
              className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Update Farm</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-slate-500 block">Location</span>
              <strong className="text-sm text-slate-900">{primaryFarm.location}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Current Crop</span>
              <strong className="text-sm text-slate-900">{primaryFarm.crop}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Cultivated Area</span>
              <strong className="text-sm text-slate-900">{primaryFarm.area}</strong>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
