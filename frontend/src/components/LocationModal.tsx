"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Navigation, Compass, AlertCircle, CheckCircle2, ChevronRight, X } from "lucide-react";
import { ALL_INDIA_LOCATIONS, reverseGeocodeCoords } from "@/lib/locationData";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLocationSet: (locationStr: string, stateName?: string, districtName?: string) => void;
  isMandatory?: boolean;
}

export default function LocationModal({
  isOpen,
  onClose,
  onLocationSet,
  isMandatory = false,
}: LocationModalProps) {
  const { t } = useLanguage();
  const { user } = useAuth();

  const [mode, setMode] = useState<"choice" | "manual" | "detecting">("choice");
  const [selectedState, setSelectedState] = useState<string>("Punjab");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("Patiala");
  const [cityVillage, setCityVillage] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const availableDistricts =
    ALL_INDIA_LOCATIONS.find((s) => s.state === selectedState)?.districts || [];

  useEffect(() => {
    if (availableDistricts.length > 0 && !availableDistricts.includes(selectedDistrict)) {
      setSelectedDistrict(availableDistricts[0]);
    }
  }, [selectedState, availableDistricts, selectedDistrict]);

  if (!isOpen) return null;

  const handleAutoDetect = () => {
    setErrorMsg(null);
    setMode("detecting");

    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported by your browser. Please select your location manually.");
      setMode("manual");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const geo = await reverseGeocodeCoords(latitude, longitude);

          const formatted = `${geo.city ? geo.city + ", " : ""}${geo.district}, ${geo.state}`;
          setSuccessMsg(`Detected: ${formatted}`);

          // Save to backend and local storage
          await saveLocation(formatted, geo.state, geo.district, latitude, longitude);
          setTimeout(() => {
            onLocationSet(formatted, geo.state, geo.district);
            onClose();
          }, 1000);
        } catch (e) {
          setErrorMsg("Could not resolve location coordinates. Please enter manually.");
          setMode("manual");
        }
      },
      (err) => {
        console.warn("Geolocation error:", err);
        setErrorMsg(t("loc_permission_denied", "Location permission was not granted. You can enter your location manually below."));
        setMode("manual");
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleManualSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSaving(true);

    const formatted = `${cityVillage.trim() ? cityVillage.trim() + ", " : ""}${selectedDistrict}, ${selectedState}`;

    try {
      await saveLocation(formatted, selectedState, selectedDistrict);
      setSuccessMsg("Farm location saved successfully!");
      setTimeout(() => {
        onLocationSet(formatted, selectedState, selectedDistrict);
        onClose();
      }, 700);
    } catch (e) {
      setErrorMsg("Failed to save location. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const saveLocation = async (
    locationStr: string,
    stateName?: string,
    districtName?: string,
    lat?: number,
    lon?: number
  ) => {
    const payload = {
      country: "India",
      state: stateName || "Punjab",
      district: districtName || "Patiala",
      location: locationStr,
      latitude: lat,
      longitude: lon,
      source: lat ? "browser_geolocation" : "manual_selection",
      userId: user?.uid || "default-user",
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem("harvestiq_farm_location", JSON.stringify(payload));

    // Persist to backend
    try {
      await fetch("http://localhost:8000/api/farms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.uid || "default-user",
          location: locationStr,
          crop: "wheat",
          area: 2.0,
          soil: "loamy",
          irrigation: "drip",
        }),
      });
    } catch (e) {
      console.warn("Backend farm location save offline fallback:", e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs font-sans animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 relative">
        {!isMandatory && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 border border-emerald-200">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-tight">
              {t("loc_title", "Set Your Farm Location")}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t("loc_subtitle", "Allow HarvestIQ to use your location for accurate local weather and recommendations.")}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p>{errorMsg}</p>
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <p className="font-semibold">{successMsg}</p>
          </div>
        )}

        {mode === "detecting" && (
          <div className="py-8 text-center space-y-3">
            <div className="w-10 h-10 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-semibold text-slate-700">
              {t("loc_detecting", "Detecting your location across India...")}
            </p>
            <p className="text-[11px] text-slate-400">
              Please click "Allow" in your browser prompt
            </p>
          </div>
        )}

        {mode === "choice" && (
          <div className="space-y-3 pt-2">
            <button
              onClick={handleAutoDetect}
              className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-emerald-600/30 hover:border-emerald-600 bg-emerald-50/40 hover:bg-emerald-50 text-left transition group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                  <Navigation className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800">
                    {t("loc_allow_btn", "Detect Location Automatically")}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Uses GPS to detect your State, District, and Village
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700" />
            </button>

            <button
              onClick={() => setMode("manual")}
              className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-left transition group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    {t("loc_manual_btn", "Enter Location Manually")}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Select from 36 Indian States and all agricultural districts
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        )}

        {mode === "manual" && (
          <form onSubmit={handleManualSave} className="space-y-3.5 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t("loc_state_label", "State / Union Territory")}
              </label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-emerald-600 cursor-pointer"
              >
                {ALL_INDIA_LOCATIONS.map((s) => (
                  <option key={s.state} value={s.state}>
                    {s.state}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t("loc_district_label", "District")}
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-emerald-600 cursor-pointer"
              >
                {availableDistricts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t("loc_city_label", "Village / Town / City (Optional)")}
              </label>
              <input
                type="text"
                value={cityVillage}
                onChange={(e) => setCityVillage(e.target.value)}
                placeholder="e.g. Samana, Nabha, Tenali..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="pt-2 flex items-center gap-2.5">
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-2.5 rounded-xl shadow-xs transition cursor-pointer"
              >
                {isSaving ? t("common_loading", "Saving...") : t("loc_save_btn", "Confirm Farm Location")}
              </button>

              <button
                type="button"
                onClick={() => setMode("choice")}
                className="px-4 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs rounded-xl transition cursor-pointer"
              >
                {t("common_cancel", "Back")}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
