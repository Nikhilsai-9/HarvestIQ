"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import {
  Globe,
  Bell,
  LogOut,
  Save,
  CheckCircle2,
  Sliders,
  ShieldCheck,
} from "lucide-react";

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const [language, setLanguage] = useState("en");
  const [unitSystem, setUnitSystem] = useState("metric");
  const [notifySimulations, setNotifySimulations] = useState(true);
  const [notifyWeather, setNotifyWeather] = useState(true);
  const [notifyReminders, setNotifyReminders] = useState(true);

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <AppLayout title="Settings" subtitle="Manage your language preferences and notification alerts">
      <div className="max-w-4xl space-y-6">
        {saved && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-xl flex items-center gap-3 text-xs font-semibold animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Preferences saved successfully!</span>
          </div>
        )}

        {/* 1. Language Selection */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs space-y-4">
          <div>
            <h2 className="font-display font-bold text-base text-slate-900 flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-600" />
              <span>Language &amp; Region</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose your primary agricultural advisory language.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Interface &amp; AI Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-emerald-600"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी (Hindi)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                <option value="mr">मराठी (Marathi)</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                <option value="ml">മലയാളം (Malayalam)</option>
                <option value="bn">বাংলা (Bengali)</option>
                <option value="gu">ગુજરાતી (Gujarati)</option>
                <option value="or">ଓଡ଼ିଆ (Odia)</option>
                <option value="ur">اردو (Urdu)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Measurement System
              </label>
              <select
                value={unitSystem}
                onChange={(e) => setUnitSystem(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-emerald-600"
              >
                <option value="metric">Metric (Hectares, Quintals, Liters)</option>
                <option value="imperial">Imperial (Acres, Maunds, Gallons)</option>
              </select>
            </div>
          </div>
        </div>

        {/* 2. Notifications */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs space-y-4">
          <div>
            <h2 className="font-display font-bold text-base text-slate-900 flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-600" />
              <span>Notification Preferences</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Control which agricultural updates and simulation results trigger alerts.
            </p>
          </div>

          <div className="space-y-3 pt-1 text-xs">
            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 cursor-pointer">
              <div>
                <strong className="block text-slate-900">Simulation Completed Alerts</strong>
                <span className="text-slate-500">Receive notifications when strategy comparisons finish processing</span>
              </div>
              <input
                type="checkbox"
                checked={notifySimulations}
                onChange={(e) => setNotifySimulations(e.target.checked)}
                className="accent-emerald-600 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 cursor-pointer">
              <div>
                <strong className="block text-slate-900">Regional Weather Alerts</strong>
                <span className="text-slate-500">Notify when seasonal rainfall or temperature trends shift significantly</span>
              </div>
              <input
                type="checkbox"
                checked={notifyWeather}
                onChange={(e) => setNotifyWeather(e.target.checked)}
                className="accent-emerald-600 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 cursor-pointer">
              <div>
                <strong className="block text-slate-900">Crop Stage &amp; Irrigation Reminders</strong>
                <span className="text-slate-500">Timely notifications for critical growth stages (e.g. CRI watering in wheat)</span>
              </div>
              <input
                type="checkbox"
                checked={notifyReminders}
                onChange={(e) => setNotifyReminders(e.target.checked)}
                className="accent-emerald-600 w-4 h-4 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Save Button & Subtle Sign Out */}
        <div className="flex justify-between items-center pt-2">
          <button
            type="button"
            onClick={handleSignOut}
            className="text-xs font-semibold text-red-600 hover:underline flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-xs transition inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
