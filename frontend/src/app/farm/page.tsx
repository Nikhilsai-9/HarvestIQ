"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import { ALL_INDIA_LOCATIONS } from "@/lib/locationData";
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
  const currentStateObj = ALL_INDIA_LOCATIONS.find((s) => s.state === selectedState) || ALL_INDIA_LOCATIONS[0];
  const availableDistricts = currentStateObj.districts;

  useEffect(() => {
    const locSaved = localStorage.getItem("harvestiq_farm_location");
    if (locSaved) {
      try {
        const l = JSON.parse(locSaved);
        if (l.state) setSelectedState(l.state);
        if (l.district) setSelectedDistrict(l.district);
        if (l.location) setLocation(l.location);
      } catch {}
    }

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
    const sObj = ALL_INDIA_LOCATIONS.find((s) => s.state === newState);
    if (sObj && sObj.districts.length > 0) {
      const firstDist = sObj.districts[0];
      setSelectedDistrict(firstDist);
      const locStr = village ? `${village}, ${firstDist}, ${newState}` : `${firstDist}, ${newState}`;
      setLocation(locStr);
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
    } catch {
      // Keep existing
    } finally {
      setIsFetchingWeather(false);
    }
  };

  const handleSave = async () => {
    const locStr = village ? `${village}, ${selectedDistrict}, ${selectedState}` : `${selectedDistrict}, ${selectedState}`;
    const profile = {
      state: selectedState,
      district: selectedDistrict,
      village,
      location: locStr,
      crop,
      area,
      soil,
      irrigation,
      weatherInfo
    };
    localStorage.setItem("harvestiq_farm_profile", JSON.stringify(profile));

    try {
      await fetch("http://localhost:8000/api/farms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
    } catch {}

    setSavedSuccess(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  const soilOptions = [
    { id: "loamy", name: "Loamy Soil", desc: "Good balance of water and drainage (+5% yield)" },
    { id: "clay_loam", name: "Clay Loam", desc: "High water retention for heavy root feeding" },
    { id: "alluvial", name: "Alluvial Soil", desc: "Highly fertile river plain soils (+8% yield)" },
    { id: "black_cotton", name: "Black Soil", desc: "Rich clay base ideal for moisture retention" },
    { id: "sandy_loam", name: "Sandy Loam", desc: "Free draining; requires regular watering" },
    { id: "sandy", name: "Sandy / Arid", desc: "High water percolation; prone to drought" },
  ];

  const irrigationOptions = [
    { id: "drip", name: "Drip Irrigation", desc: "Highest water efficiency (+22% yield gain)" },
    { id: "sprinkler", name: "Sprinkler System", desc: "Uniform coverage for undulating land" },
    { id: "flood", name: "Flood / Furrow", desc: "Traditional gravity flow method" },
    { id: "rainfed", name: "Rain-fed Only", desc: "Zero supplemental irrigation" },
  ];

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
                  {ALL_INDIA_LOCATIONS.map((s) => (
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

              {/* Village / Town input */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Village / Town / PIN (Optional)</label>
                <input
                  type="text"
                  value={village}
                  onChange={(e) => handleVillageChange(e.target.value)}
                  placeholder="e.g. Nabha, Samana"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {/* Fetch Weather Button */}
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs font-medium text-slate-500">
                Selected Location: <strong className="text-slate-900">{location}</strong>
              </span>
              <button
                type="button"
                onClick={fetchWeather}
                disabled={isFetchingWeather}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition"
              >
                {isFetchingWeather ? "Fetching..." : "Fetch Live Open-Meteo Weather"}
              </button>
            </div>

            {/* Weather preview */}
            <div className="mt-3 bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CloudSun className="w-6 h-6 text-amber-500" />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">
                    Climate Profile: Avg Temp {weatherInfo.temp}°C • Seasonal Rainfall {weatherInfo.rainfall} mm
                  </span>
                  <span className="text-[11px] text-slate-500">{weatherInfo.source}</span>
                </div>
              </div>
              <span className="text-xs bg-white text-emerald-800 font-bold px-2.5 py-1 rounded-lg border border-emerald-200">
                Open-Meteo Verified
              </span>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Step 2 & 3: Crop and Farm Size */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
                <Sprout className="w-4 h-4 text-emerald-600" />
                <span>Crop Selection</span>
              </label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-emerald-600"
              >
                <option value="wheat">Wheat (Rabi — MSP ₹2,275/qt)</option>
                <option value="rice">Paddy Rice (Kharif — MSP ₹2,300/qt)</option>
                <option value="maize">Maize (Kharif — MSP ₹2,090/qt)</option>
                <option value="cotton">Cotton (Kharif — MSP ₹7,121/qt)</option>
                <option value="mustard">Mustard (Rabi — MSP ₹5,650/qt)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-900 mb-1">
                Farm Size (Hectares)
              </label>
              <input
                type="number"
                min={0.5}
                max={100}
                step={0.5}
                value={area}
                onChange={(e) => setArea(parseFloat(e.target.value) || 1.0)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-emerald-600"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">1 hectare ≈ 2.47 acres</span>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Soil Selector */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600" />
              <span>Soil Texture &amp; Quality</span>
            </label>
            <p className="text-xs text-slate-500 mb-3">
              Select your field soil type. Our AquaCrop physics model adjusts water retention accordingly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {soilOptions.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  onClick={() => setSoil(s.id)}
                  className={`p-3.5 rounded-xl border text-left transition ${
                    soil === s.id
                      ? "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-600/20"
                      : "border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{s.name}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{s.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Irrigation Selector */}
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Droplets className="w-4 h-4 text-emerald-600" />
              <span>Primary Irrigation Method</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-3">
              {irrigationOptions.map((i) => (
                <button
                  type="button"
                  key={i.id}
                  onClick={() => setIrrigation(i.id)}
                  className={`p-3.5 rounded-xl border text-left transition ${
                    irrigation === i.id
                      ? "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-600/20"
                      : "border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{i.name}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{i.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 6: Save Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save My Farm Profile →
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
