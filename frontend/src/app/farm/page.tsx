"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import { INDIA_STATES_DATA } from "@/data/indiaLocations";
import {
  MapPin,
  Sprout,
  Droplets,
  Layers,
  CheckCircle2,
  CloudSun,
  Save,
  ArrowRight,
  Info,
} from "lucide-react";

export default function FarmSetupPage() {
  const router = useRouter();

  const [selectedState, setSelectedState] = useState("Punjab");
  const [selectedDistrict, setSelectedDistrict] = useState("Patiala");
  const [village, setVillage] = useState("");
  const [location, setLocation] = useState("Patiala, Punjab");
  
  const [weatherInfo, setWeatherInfo] = useState({
    temp: 22.0,
    rainfall: 450.0,
    source: "Open-Meteo 80-Yr Climate Normal",
  });
  const [crop, setCrop] = useState("wheat");
  const [area, setArea] = useState(2.0);
  const [soil, setSoil] = useState("loamy");
  const [irrigation, setIrrigation] = useState("drip");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isFetchingWeather, setIsFetchingWeather] = useState(false);

  // Available districts for the selected state
  const currentStateObj = INDIA_STATES_DATA.find((s) => s.state === selectedState) || INDIA_STATES_DATA[15];
  const availableDistricts = currentStateObj.districts;

  useEffect(() => {
    const saved = localStorage.getItem("harvestiq_farm_profile");
    if (saved) {
      try {
        const d = JSON.parse(saved);
        if (d.state) setSelectedState(d.state);
        if (d.district) setSelectedDistrict(d.district);
        if (d.village) setVillage(d.village);
        if (d.location) setLocation(d.location);
        if (d.crop) setCrop(d.crop);
        if (d.area) setArea(d.area);
        if (d.soil) setSoil(d.soil);
        if (d.irrigation) setIrrigation(d.irrigation);
        if (d.weatherInfo) setWeatherInfo(d.weatherInfo);
      } catch {}
    }
  }, []);

  const handleStateChange = (newState: string) => {
    setSelectedState(newState);
    const sObj = INDIA_STATES_DATA.find((s) => s.state === newState);
    if (sObj && sObj.districts.length > 0) {
      const firstDist = sObj.districts[0];
      setSelectedDistrict(firstDist);
      const locStr = village ? `${village}, ${firstDist}, ${newState}` : `${firstDist}, ${newState}`;
      setLocation(locStr);
      if (sObj.defaultCrop) setCrop(sObj.defaultCrop);
    }
  };

  const handleDistrictChange = (newDist: string) => {
    setSelectedDistrict(newDist);
    const locStr = village ? `${village}, ${newDist}, ${selectedState}` : `${newDist}, ${selectedState}`;
    setLocation(locStr);
  };

  const handleVillageChange = (v: string) => {
    setVillage(v);
    const locStr = v ? `${v}, ${selectedDistrict}, ${selectedState}` : `${selectedDistrict}, ${selectedState}`;
    setLocation(locStr);
  };

  const fetchWeather = async () => {
    setIsFetchingWeather(true);
    try {
      const locQuery = `${selectedDistrict}, ${selectedState}`;
      const resp = await fetch("http://localhost:8000/api/weather/fetch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location: locQuery }),
      });
      if (resp.ok) {
        const d = await resp.json();
        setWeatherInfo({
          temp: d.weather.avg_temp_c,
          rainfall: d.weather.rainfall_mm,
          source: d.weather.source || "Open-Meteo Live",
        });
      }
    } catch (e) {
      console.warn("Weather fetch fallback:", e);
    } finally {
      setIsFetchingWeather(false);
    }
  };

  const soilTypes = [
    { id: "loamy", name: "Loamy Soil", desc: "Balanced moisture retention & aeration. Ideal for wheat, pulses, vegetables." },
    { id: "clay", name: "Clay Soil", desc: "High water-holding capacity. Ideal for paddy rice & sugarcane." },
    { id: "sandy", name: "Sandy Soil", desc: "High drainage, low retention. Ideal for millets, groundnut, cotton." },
    { id: "black", name: "Black Cotton Soil", desc: "High clay content with swelling capacity. Standard for cotton & soybean." },
    { id: "alluvial", name: "Alluvial Soil", desc: "Rich fertile silt from river basins. High natural fertility for cereal grains." },
    { id: "red", name: "Red / Laterite Soil", desc: "Porous & well-drained. Suitable for oilseeds, pulses, and plantation crops." },
  ];

  const crops = [
    { id: "wheat", name: "Wheat (Rabi Season)", category: "Cereal Grain" },
    { id: "rice", name: "Rice / Paddy (Kharif)", category: "Cereal Grain" },
    { id: "maize", name: "Maize (Corn)", category: "Coarse Cereal" },
    { id: "cotton", name: "Cotton", category: "Commercial Cash Crop" },
    { id: "mustard", name: "Mustard (Rabi)", category: "Oilseed" },
    { id: "soybean", name: "Soybean", category: "Oilseed & Pulse" },
    { id: "sugarcane", name: "Sugarcane", category: "Commercial Crop" },
    { id: "gram", name: "Chickpea / Gram", category: "Pulse" },
  ];

  const irrigationMethods = [
    { id: "drip", name: "Drip Irrigation", eff: "90% Water Efficiency (Lowest Evaporation Loss)" },
    { id: "sprinkler", name: "Sprinkler Irrigation", eff: "75% Water Efficiency (Moderate Uniformity)" },
    { id: "flood", name: "Conventional Flood Irrigation", eff: "45% Water Efficiency (High Runoff & Deep Drainage Loss)" },
    { id: "rainfed", name: "Rainfed (No Supplemental Water)", eff: "Dependent entirely on monsoon precipitation" },
  ];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const profile = {
      state: selectedState,
      district: selectedDistrict,
      village,
      location,
      crop,
      area,
      soil,
      irrigation,
      weatherInfo,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem("harvestiq_farm_profile", JSON.stringify(profile));

    try {
      await fetch("http://localhost:8000/api/farms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location,
          crop,
          area,
          soil,
          irrigation,
        }),
      });
    } catch {}

    setSavedSuccess(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <AppLayout title="My Farm" subtitle="Manage your farm location, soil texture, crop, and irrigation baseline">
      <div className="max-w-4xl space-y-6">
        {savedSuccess && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-xl flex items-center gap-3 text-xs font-semibold animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Farm profile saved successfully! Redirecting to Dashboard...</span>
          </div>
        )}

        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-2xs space-y-6">
          {/* Location Selector */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Location (All-India Coverage)</span>
            </label>
            <p className="text-xs text-slate-500 mb-3">
              Select your State / UT, District, and Village. We fetch historical weather and climate normals automatically.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              {/* State Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">State / Union Territory</label>
                <select
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-medium focus:outline-none focus:border-emerald-600"
                >
                  {INDIA_STATES_DATA.map((s) => (
                    <option key={s.state} value={s.state}>
                      {s.state}
                    </option>
                  ))}
                </select>
              </div>

              {/* District Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">District</label>
                <select
                  value={selectedDistrict}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-medium focus:outline-none focus:border-emerald-600"
                >
                  {availableDistricts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Village Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Village / Locality</label>
                <input
                  type="text"
                  placeholder="e.g. Samana, Nabha"
                  value={village}
                  onChange={(e) => handleVillageChange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {/* Weather Card */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
                  <CloudSun className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">
                    Climate Normals for {selectedDistrict}, {selectedState}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Seasonal Temp: <strong className="text-slate-800">{weatherInfo.temp}°C</strong> | Normal Rainfall: <strong className="text-slate-800">{weatherInfo.rainfall} mm</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={fetchWeather}
                disabled={isFetchingWeather}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-white border border-slate-200 px-3 py-2 rounded-lg shadow-2xs hover:bg-slate-50 transition"
              >
                {isFetchingWeather ? "Fetching Live..." : "Refresh Climate Data"}
              </button>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            {/* Primary Crop */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
                <Sprout className="w-4 h-4 text-emerald-600" />
                <span>Primary Crop</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {crops.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCrop(c.id)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      crop === c.id
                        ? "bg-emerald-50 border-emerald-600 text-emerald-950 font-bold shadow-2xs"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <p className="text-xs font-bold">{c.name}</p>
                    <span className="text-[10px] text-slate-500 block mt-0.5">{c.category}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Farm Area */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1">
                Field Area (in Hectares)
              </label>
              <p className="text-xs text-slate-500 mb-2">1 Hectare ≈ 2.47 Acres</p>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="0.1"
                  max="100"
                  step="0.1"
                  value={area}
                  onChange={(e) => setArea(parseFloat(e.target.value) || 1.0)}
                  className="w-32 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
                />
                <span className="text-xs font-semibold text-slate-600">
                  Hectares (≈ {(area * 2.471).toFixed(1)} Acres)
                </span>
              </div>
            </div>

            {/* Soil Texture Classification */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600" />
                <span>Soil Texture Classification</span>
              </label>
              <p className="text-xs text-slate-500 mb-2">
                AquaCrop physical water retention curves are parameterized by soil texture.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {soilTypes.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSoil(s.id)}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                      soil === s.id
                        ? "bg-emerald-50 border-emerald-600 text-emerald-950 font-bold shadow-2xs"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">{s.name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Baseline Irrigation Method */}
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
                <Droplets className="w-4 h-4 text-sky-600" />
                <span>Baseline Irrigation Method</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {irrigationMethods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setIrrigation(m.id)}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                      irrigation === m.id
                        ? "bg-emerald-50 border-emerald-600 text-emerald-950 font-bold shadow-2xs"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">{m.name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{m.eff}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
              <button
                type="submit"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Farm Setup</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
