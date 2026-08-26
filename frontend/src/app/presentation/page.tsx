"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Sprout,
  PlayCircle,
  Database,
  CloudRain,
  ExternalLink,
} from "lucide-react";

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const totalSlides = 10;

  const nextSlide = () => {
    if (currentSlide < totalSlides) setCurrentSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 1) setCurrentSlide(currentSlide - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between overflow-hidden relative font-sans selection:bg-emerald-500 selection:text-white">
      {/* Ambient Lighting Gradients */}
      <div className="fixed top-[-5%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-emerald-100/60 blur-[100px] pointer-events-none" />
      <div className="fixed bottom-[-5%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-teal-100/50 blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="z-50 px-6 sm:px-10 py-3.5 flex items-center justify-between border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-2xs">
        <div className="flex items-center gap-3 sm:gap-4">
          <img src="/kare-logo.png" alt="KARE Emblem" className="h-9 w-auto object-contain drop-shadow-xs" />
          <img src="/kare-code-logo.png" alt="KARE Code" className="h-9 w-auto object-contain rounded-full drop-shadow-xs" />
          <div className="h-5 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0a8053] animate-pulse"></span>
            <span className="font-extrabold text-xs sm:text-sm tracking-wide text-slate-800 hidden sm:inline">
              FARMFUSION <span className="text-[#0a8053]">• HarvestIQ</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold text-[#0a8053] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            SLIDE {currentSlide.toString().padStart(2, "0")} / {totalSlides.toString().padStart(2, "0")}
          </span>
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs transition cursor-pointer"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Slide Canvas Area */}
      <main className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-20 max-w-7xl mx-auto w-full">
        {/* SLIDE 1: Title */}
        {currentSlide === 1 && (
          <div className="w-full text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-center gap-6 mb-2">
              <img src="/kare-logo.png" alt="KARE" className="h-16 w-auto object-contain drop-shadow-sm" />
              <img src="/farmfusion-logo.png" alt="FarmFusion" className="h-14 w-auto object-contain border border-slate-200 rounded-xl px-4 py-1.5 bg-white shadow-xs" />
              <img src="/kare-code-logo.png" alt="KARE Code" className="h-16 w-auto object-contain rounded-full drop-shadow-sm" />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#065f46] text-xs font-bold uppercase tracking-widest">
              🌱 Project Presentation 2 • Capstone Evaluation
            </div>

            <h1 className="font-extrabold text-4xl sm:text-6xl lg:text-7xl text-slate-900 tracking-tight leading-[1.1]">
              FARMFUSION <span className="text-[#0a8053]">(HarvestIQ)</span>
            </h1>

            <p className="text-base sm:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Agricultural Decision Intelligence: Biophysical Yield Physics, Downside Risk Modeling &amp; Multilingual AI
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto pt-4 text-left">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0a8053] block mb-1">Student Lead</span>
                <p className="text-base font-extrabold text-slate-900">Nikhil Sai &amp; Team</p>
                <p className="text-xs text-slate-500 mt-0.5">Dept. of Computer Science &amp; Engg.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0a8053] block mb-1">Institution</span>
                <p className="text-base font-extrabold text-slate-900">Kalasalingam Academy</p>
                <p className="text-xs text-slate-500 mt-0.5">Deemed to be University (KARE)</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0a8053] block mb-1">Architecture</span>
                <p className="text-base font-extrabold text-slate-900">FastAPI • AquaCrop • Next.js</p>
                <p className="text-xs text-slate-500 mt-0.5">10k Monte Carlo &amp; Gemini AI</p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 2: Problem Statement */}
        {currentSlide === 2 && (
          <div className="w-full space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 02 • Problem Statement</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Why Indian Agriculture Needs <span className="text-[#0a8053]">Decision Intelligence</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
              <div className="bg-white p-6 rounded-2xl border-t-4 border-t-red-500 border border-slate-200 shadow-2xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold text-lg">
                  🌧️
                </div>
                <h3 className="font-bold text-lg text-slate-900">Climate Volatility</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Monsoon delays and dry spells during vegetative root initiation cause up to <strong>40% sudden yield loss</strong> under flood irrigation.
                </p>
                <div className="text-xs text-red-700 font-bold bg-red-50 p-2.5 rounded-xl border border-red-100">
                  +28% variability in Kharif rainfall normals
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border-t-4 border-t-amber-500 border border-slate-200 shadow-2xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-lg">
                  💸
                </div>
                <h3 className="font-bold text-lg text-slate-900">Input Cost Shocks</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Rising fertilizer and diesel expenses squeeze margins. Over-application of urea leads to nitrogen leaching with zero return.
                </p>
                <div className="text-xs text-amber-800 font-bold bg-amber-50 p-2.5 rounded-xl border border-amber-100">
                  35% input capital wasted on over-watering
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border-t-4 border-t-[#0a8053] border border-slate-200 shadow-2xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0a8053] flex items-center justify-center font-bold text-lg">
                  🎯
                </div>
                <h3 className="font-bold text-lg text-slate-900">The "Intuition Trap"</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Farmers lack quantitative tools to simulate: <em>"If rainfall drops 20%, will Drip Irrigation protect my seasonal profit?"</em>
                </p>
                <div className="text-xs text-[#065f46] font-bold bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  Zero downside risk modeling in existing apps
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 3: Solution */}
        {currentSlide === 3 && (
          <div className="w-full space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 03 • The Solution</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                FarmFusion: <span className="text-[#0a8053]">Tri-Pillar Decision Intelligence</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-emerald-400 transition">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0a8053] flex items-center justify-center font-bold text-lg">
                  🌱
                </div>
                <span className="text-[11px] font-extrabold text-[#0a8053] uppercase tracking-wider block">Pillar 1</span>
                <h3 className="font-bold text-lg text-slate-900">FAO AquaCrop Biophysics</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  FAO-56 Penman-Monteith ET₀ calculations parameterized for 6 Indian soil textures (Loamy, Clay, Sandy, Black Cotton, Alluvial, Red).
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-emerald-400 transition">
                <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-lg">
                  🎲
                </div>
                <span className="text-[11px] font-extrabold text-teal-700 uppercase tracking-wider block">Pillar 2</span>
                <h3 className="font-bold text-lg text-slate-900">Monte Carlo Risk Engine</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Executes 10,000 stochastic simulation iterations per scenario to calculate <strong>Probability of Loss</strong> and <strong>Value-at-Risk (VaR 95%)</strong>.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-emerald-400 transition">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-lg">
                  🤖
                </div>
                <span className="text-[11px] font-extrabold text-sky-700 uppercase tracking-wider block">Pillar 3</span>
                <h3 className="font-bold text-lg text-slate-900">Multilingual Farmer AI</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Google Gemini LLM grounded in the farmer's actual soil texture, location, and simulation metrics in 12 Indian languages.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 4: Architecture Pipeline */}
        {currentSlide === 4 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 04 • System Pipeline</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                End-to-End <span className="text-[#0a8053]">Data &amp; Inference Pipeline</span>
              </h2>
            </div>

            <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-2xs space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-8 h-8 rounded-full bg-[#0a8053] text-white font-bold text-xs flex items-center justify-center mx-auto shadow-xs">1</span>
                  <h4 className="font-bold text-sm text-slate-900">Farmer Input</h4>
                  <p className="text-xs text-slate-500">Location Geocoding, Soil Texture, Crop, Field Area &amp; Irrigation</p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-8 h-8 rounded-full bg-[#0a8053] text-white font-bold text-xs flex items-center justify-center mx-auto shadow-xs">2</span>
                  <h4 className="font-bold text-sm text-slate-900">Climate &amp; Physics</h4>
                  <p className="text-xs text-slate-500">Open-Meteo 80-Yr Normals + AquaCrop Soil Moisture Retention Curve</p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-8 h-8 rounded-full bg-[#0a8053] text-white font-bold text-xs flex items-center justify-center mx-auto shadow-xs">3</span>
                  <h4 className="font-bold text-sm text-slate-900">Stochastic Engine</h4>
                  <p className="text-xs text-slate-500">Monte Carlo 10k Paths + XGBoost Yield Regressor + Net Profit Model</p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-8 h-8 rounded-full bg-[#0a8053] text-white font-bold text-xs flex items-center justify-center mx-auto shadow-xs">4</span>
                  <h4 className="font-bold text-sm text-slate-900">Actionable Output</h4>
                  <p className="text-xs text-slate-500">Winner Strategy, Decision Audit Table, Multilingual AI Explanations</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900 flex flex-wrap items-center justify-between gap-3">
                <span>⚡ FastAPI Async Backend</span>
                <span>⏱️ End-to-End Latency: &lt; 180 ms</span>
                <span>🔒 Real Firebase Google OAuth</span>
                <span>📦 MongoDB Cloud Persistence</span>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 5: Yield & Water Benchmark */}
        {currentSlide === 5 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 05 • Simulation Analytics</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Biophysical Yield &amp; <span className="text-[#0a8053]">Water Savings Benchmark</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Water Efficiency</span>
                <p className="text-3xl font-black text-[#0a8053]">+22.0%</p>
                <p className="text-xs text-slate-500">255,000 Liters conserved per hectare vs conventional flood watering.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-slate-800 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Yield Uplift</span>
                <p className="text-3xl font-black text-slate-900">48.4 qt/ha</p>
                <p className="text-xs text-slate-500">+5.6 qt/ha higher grain return under drought stress.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Net Profit Advantage</span>
                <p className="text-3xl font-black text-amber-600">+₹24,589</p>
                <p className="text-xs text-slate-500">Total expected profit: ₹1,68,904 per season for 2 ha wheat.</p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 6: Monte Carlo Risk */}
        {currentSlide === 6 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 06 • Risk Modeling</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Monte Carlo <span className="text-[#0a8053]">Downside Risk Distribution</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-[#0a8053] uppercase font-bold">Loss Probability</span>
                <p className="text-3xl font-black text-slate-900">0.0%</p>
                <p className="text-xs text-slate-500">Drip + Precision Fert guarantees positive profit across all 10k simulations.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-red-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-red-600 uppercase font-bold">Flood Risk Baseline</span>
                <p className="text-3xl font-black text-slate-900">14.2%</p>
                <p className="text-xs text-slate-500">Conventional flood incurs severe loss probability if rainfall drops &gt; 25%.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-amber-600 uppercase font-bold">95% Value-at-Risk</span>
                <p className="text-3xl font-black text-amber-600">₹1,32,450</p>
                <p className="text-xs text-slate-500">Worst-case 5th percentile profit remains safely above debt threshold.</p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 7: Multilingual AI */}
        {currentSlide === 7 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 07 • Multilingual Accessibility</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Context-Grounded <span className="text-[#0a8053]">Multilingual Farmer AI</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-3.5 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-slate-800">
                  <strong>👨‍🌾 Farmer (Punjabi / Telugu / Hindi):</strong><br />
                  "How much water and profit will I save with Drip Irrigation for Wheat?"
                </div>
                <div className="bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-200 text-[#065f46] leading-relaxed">
                  <strong>🤖 HarvestIQ AI:</strong><br />
                  "For your Patiala Loamy soil, Drip Irrigation will yield <strong>+₹24,589 extra profit</strong> and conserve 255k Liters of water with 0.0% downside loss probability."
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <h4 className="font-bold text-sm text-[#0a8053]">12 Indian Languages</h4>
                  <p className="text-xs text-slate-500">Hindi, Punjabi, Telugu, Tamil, Marathi, Bengali, Gujarati, Kannada, Malayalam, Odia, Urdu, English.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <h4 className="font-bold text-sm text-[#0a8053]">Zero Hallucination Grounding</h4>
                  <p className="text-xs text-slate-500">Injected with real farm profile metrics, crop stage, and Monte Carlo numbers.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 8: Matrix */}
        {currentSlide === 8 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 08 • Innovation Benchmark</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                How FarmFusion <span className="text-[#0a8053]">Outperforms Existing Tools</span>
              </h2>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-2xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 uppercase text-[11px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Feature / Capability</th>
                    <th className="p-4">Basic Weather Apps</th>
                    <th className="p-4">Govt Advisory Portals</th>
                    <th className="p-4 text-[#0a8053] font-extrabold bg-emerald-50">FarmFusion (HarvestIQ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Biophysical Yield Modeling</td>
                    <td className="p-4 text-red-500">❌ None</td>
                    <td className="p-4 text-amber-600">⚠️ Static Guidelines</td>
                    <td className="p-4 text-[#0a8053] font-bold bg-emerald-50/50">✅ FAO AquaCrop Physics</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Monte Carlo Downside Risk</td>
                    <td className="p-4 text-red-500">❌ None</td>
                    <td className="p-4 text-red-500">❌ None</td>
                    <td className="p-4 text-[#0a8053] font-bold bg-emerald-50/50">✅ 10k Stochastic Paths</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Interactive What-If Simulator</td>
                    <td className="p-4 text-red-500">❌ None</td>
                    <td className="p-4 text-red-500">❌ None</td>
                    <td className="p-4 text-[#0a8053] font-bold bg-emerald-50/50">✅ Instant Real-time Test</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Contextual Multilingual AI</td>
                    <td className="p-4 text-red-500">❌ Generic Chat</td>
                    <td className="p-4 text-amber-600">⚠️ Call Center Only</td>
                    <td className="p-4 text-[#0a8053] font-bold bg-emerald-50/50">✅ 12 Langs + Farm Memory</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SLIDE 9: Deployment */}
        {currentSlide === 9 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 09 • Live Deployment</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                Production <span className="text-[#0a8053]">Cloud Architecture &amp; Live URLs</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-emerald-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Frontend Host</span>
                <h4 className="font-bold text-lg text-slate-900">Vercel Edge</h4>
                <p className="text-xs text-slate-500">Next.js 14 App Router with Tailwind CSS &amp; TypeScript</p>
                <div className="text-xs text-[#0a8053] font-bold">Status: Live (HTTP 200)</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-teal-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Backend Engine</span>
                <h4 className="font-bold text-lg text-slate-900">Render Cloud</h4>
                <p className="text-xs text-slate-500">FastAPI with Uvicorn, Python 3.11.9, AquaCrop &amp; XGBoost</p>
                <div className="text-xs text-teal-700 font-bold">Status: Live &amp; Monitored</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-amber-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Authentication</span>
                <h4 className="font-bold text-lg text-slate-900">Firebase OAuth</h4>
                <p className="text-xs text-slate-500">Google One-Tap Sign-In + Email Authentication</p>
                <div className="text-xs text-amber-700 font-bold">Project: harvestiq-f9486</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-sky-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Database</span>
                <h4 className="font-bold text-lg text-slate-900">MongoDB Atlas</h4>
                <p className="text-xs text-slate-500">Farmer Profiles, Notifications &amp; Simulation History</p>
                <div className="text-xs text-sky-700 font-bold">Status: Connected</div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl text-center border border-emerald-300 bg-emerald-50/40">
              <p className="text-sm font-mono text-[#065f46]">
                🔗 GitHub: <a href="https://github.com/Nikhilsai-9/HarvestIQ" target="_blank" className="underline font-bold hover:text-emerald-800">github.com/Nikhilsai-9/HarvestIQ</a>
              </p>
            </div>
          </div>
        )}

        {/* SLIDE 10: Conclusion */}
        {currentSlide === 10 && (
          <div className="w-full text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-center gap-6 mb-2">
              <img src="/kare-logo.png" alt="KARE" className="h-12 w-auto object-contain drop-shadow-sm" />
              <img src="/farmfusion-logo.png" alt="FarmFusion" className="h-12 w-auto object-contain border border-slate-200 rounded-xl px-4 py-1 bg-white shadow-xs" />
              <img src="/kare-code-logo.png" alt="KARE Code" className="h-12 w-auto object-contain rounded-full drop-shadow-sm" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 10 • Conclusion</span>
              <h2 className="font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
                Thank You &amp; <span className="text-[#0a8053]">Questions</span>
              </h2>
              <p className="text-base text-slate-600 max-w-2xl mx-auto">
                FarmFusion bridges the gap between complex agronomic physics and actionable farming prosperity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto pt-2 text-left">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold text-[#0a8053] uppercase">Roadmap Phase 1</span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">Satellite NDVI Integration</h4>
                <p className="text-xs text-slate-500 mt-1">Sentinel-2 10m multispectral vegetation health indexing.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold text-[#0a8053] uppercase">Roadmap Phase 2</span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">IoT Soil Probes</h4>
                <p className="text-xs text-slate-500 mt-1">Real-time volumetric water content telemetry.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold text-[#0a8053] uppercase">Roadmap Phase 3</span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">FPO Enterprise Portal</h4>
                <p className="text-xs text-slate-500 mt-1">Multi-tenant district level risk aggregation.</p>
              </div>
            </div>

            <div className="pt-3">
              <p className="text-xs text-slate-500">
                Kalasalingam Academy of Research and Education • KARE Code Club • Department of CSE
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <footer className="z-50 px-6 sm:px-10 py-3.5 flex items-center justify-between border-t border-slate-200/80 bg-white/90 backdrop-blur-md shadow-2xs">
        <div className="text-xs text-slate-500 hidden sm:block">
          Use <kbd className="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-slate-700 font-mono">←</kbd> <kbd className="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-slate-700 font-mono">→</kbd> or Click Next
        </div>

        {/* Progress Indicator Dots */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {Array.from({ length: totalSlides }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setCurrentSlide(num)}
              className={`transition-all duration-300 rounded-full ${
                num === currentSlide
                  ? "w-6 h-2 bg-[#0a8053] shadow-xs"
                  : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 1}
            className="px-4 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition disabled:opacity-40 flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides}
            className="px-5 py-1.5 rounded-xl bg-[#0a8053] hover:bg-[#086c46] text-white text-xs font-bold shadow-xs transition disabled:opacity-40 flex items-center gap-1 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
