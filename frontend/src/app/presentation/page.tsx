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
    <div className="min-h-screen bg-[#05140b] text-white flex flex-col justify-between overflow-hidden relative font-sans selection:bg-emerald-500 selection:text-white">
      {/* Ambient Lighting Gradients */}
      <div className="fixed top-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-emerald-600/15 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-teal-500/10 blur-[140px] pointer-events-none" />

      {/* Top Header */}
      <header className="z-50 px-6 sm:px-10 py-4 flex items-center justify-between border-b border-emerald-500/10 bg-[#05140b]/80 backdrop-blur-md">
        <div className="flex items-center gap-3 sm:gap-4">
          <img src="/kare-logo.png" alt="KARE Emblem" className="h-9 w-auto object-contain bg-white px-2 py-0.5 rounded-lg shadow-sm" />
          <img src="/kare-code-logo.png" alt="KARE Code" className="h-9 w-auto object-contain rounded-full shadow-sm" />
          <div className="h-5 w-px bg-emerald-500/20 hidden sm:block" />
          <span className="font-bold text-xs sm:text-sm tracking-wide text-emerald-400 hidden sm:inline">
            FARMFUSION • HARVESTIQ
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold text-emerald-400/90 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-full">
            SLIDE {currentSlide.toString().padStart(2, "0")} / {totalSlides.toString().padStart(2, "0")}
          </span>
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300 text-xs transition cursor-pointer"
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
              <img src="/kare-logo.png" alt="KARE" className="h-16 w-auto object-contain bg-white px-3 py-1.5 rounded-xl shadow-md" />
              <img src="/farmfusion-logo.png" alt="FarmFusion" className="h-14 w-auto object-contain bg-white px-4 py-1.5 rounded-xl shadow-md" />
              <img src="/kare-code-logo.png" alt="KARE Code" className="h-16 w-auto object-contain rounded-full shadow-md" />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-widest">
              Project Presentation 2 • Capstone Evaluation
            </div>

            <h1 className="font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1]">
              FARMFUSION <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">(HarvestIQ)</span>
            </h1>

            <p className="text-base sm:text-2xl text-emerald-200/90 max-w-3xl mx-auto">
              Agricultural Decision Intelligence: Biophysical Yield Physics, Downside Risk Modeling &amp; Context-Aware Multilingual AI
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto pt-6 text-left">
              <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 backdrop-blur-md">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">Student Lead</span>
                <p className="text-base font-bold text-white">Nikhil Sai &amp; Team</p>
                <p className="text-xs text-slate-400">Dept. of Computer Science &amp; Engg.</p>
              </div>
              <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 backdrop-blur-md">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">Institution</span>
                <p className="text-base font-bold text-white">Kalasalingam Academy</p>
                <p className="text-xs text-slate-400">Deemed to be University (KARE)</p>
              </div>
              <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 backdrop-blur-md">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">Core Tech Stack</span>
                <p className="text-base font-bold text-white">FastAPI • AquaCrop • Next.js</p>
                <p className="text-xs text-slate-400">Gemini LLM • Monte Carlo Engine</p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 2: Problem Statement */}
        {currentSlide === 2 && (
          <div className="w-full space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 02 • Problem Statement</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Why Indian Agriculture Needs <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Decision Intelligence</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              <div className="bg-emerald-950/40 p-6 rounded-2xl border-l-4 border-l-red-500 border border-emerald-500/20 backdrop-blur-md space-y-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center font-bold text-lg">
                  🌧️
                </div>
                <h3 className="font-bold text-lg text-white">Climate Volatility</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Monsoon delays and dry spells during vegetative root initiation cause up to <strong>40% sudden yield loss</strong> under conventional flood irrigation.
                </p>
                <div className="text-[11px] text-red-300 font-bold bg-red-950/60 p-2 rounded-lg">
                  +28% variability in Kharif rainfall normals
                </div>
              </div>

              <div className="bg-emerald-950/40 p-6 rounded-2xl border-l-4 border-l-amber-500 border border-emerald-500/20 backdrop-blur-md space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg">
                  💸
                </div>
                <h3 className="font-bold text-lg text-white">Input Cost Shocks</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Rising fertilizer and diesel prices squeeze margins. Over-application of uncalibrated urea leads to leaching and zero incremental return.
                </p>
                <div className="text-[11px] text-amber-300 font-bold bg-amber-950/60 p-2 rounded-lg">
                  35% input capital wasted on over-watering
                </div>
              </div>

              <div className="bg-emerald-950/40 p-6 rounded-2xl border-l-4 border-l-emerald-500 border border-emerald-500/20 backdrop-blur-md space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">
                  🎯
                </div>
                <h3 className="font-bold text-lg text-white">The "Intuition Trap"</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Farmers lack quantitative what-if tools to compare candidates side-by-side: <em>"If rainfall drops 20%, will Drip Irrigation protect my profit?"</em>
                </p>
                <div className="text-[11px] text-emerald-300 font-bold bg-emerald-950/60 p-2 rounded-lg">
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
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 03 • The Solution</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                FarmFusion: <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Tri-Pillar Decision Intelligence</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              <div className="bg-emerald-950/40 p-6 rounded-2xl border border-emerald-500/30 backdrop-blur-md space-y-3">
                <div className="text-2xl mb-1">🌱</div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Pillar 1</span>
                <h3 className="font-bold text-lg text-white">FAO AquaCrop Biophysics</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Standardized FAO-56 Penman-Monteith ET₀ calculations parameterized for 6 Indian soil textures (Loamy, Clay, Sandy, Black Cotton, Alluvial, Red).
                </p>
              </div>

              <div className="bg-emerald-950/40 p-6 rounded-2xl border border-emerald-500/30 backdrop-blur-md space-y-3">
                <div className="text-2xl mb-1">🎲</div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Pillar 2</span>
                <h3 className="font-bold text-lg text-white">Monte Carlo Risk Engine</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Executes 10,000 stochastic simulation iterations per scenario to calculate <strong>Probability of Loss</strong> and <strong>Value-at-Risk (VaR 95%)</strong>.
                </p>
              </div>

              <div className="bg-emerald-950/40 p-6 rounded-2xl border border-emerald-500/30 backdrop-blur-md space-y-3">
                <div className="text-2xl mb-1">🤖</div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Pillar 3</span>
                <h3 className="font-bold text-lg text-white">Context-Aware AI Assistant</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Google Gemini LLM grounded in the farmer's actual soil texture, location, and simulation metrics in 12 Indian languages.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 4: Architecture */}
        {currentSlide === 4 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 04 • Architecture</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                End-to-End <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Data &amp; Inference Pipeline</span>
              </h2>
            </div>

            <div className="bg-emerald-950/40 p-6 rounded-3xl border border-emerald-500/30 backdrop-blur-md space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center">
                <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 space-y-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center mx-auto">1</span>
                  <h4 className="font-bold text-sm text-white">Farmer Input</h4>
                  <p className="text-[11px] text-slate-300">Location Geocoding, Soil Texture, Crop, Area &amp; Irrigation</p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 space-y-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center mx-auto">2</span>
                  <h4 className="font-bold text-sm text-white">Climate &amp; Physics</h4>
                  <p className="text-[11px] text-slate-300">Open-Meteo 80-Yr Normals + AquaCrop Moisture Retention</p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 space-y-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center mx-auto">3</span>
                  <h4 className="font-bold text-sm text-white">Stochastic Engine</h4>
                  <p className="text-[11px] text-slate-300">Monte Carlo 10k Paths + XGBoost Yield Regressor + Profit Model</p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 space-y-2">
                  <span className="w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center mx-auto">4</span>
                  <h4 className="font-bold text-sm text-white">Actionable Output</h4>
                  <p className="text-[11px] text-slate-300">Winner Strategy, Decision Audit Table, Multilingual Explanations</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 5: Yield & Water Benchmark */}
        {currentSlide === 5 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 05 • Simulation Analytics</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Biophysical Yield &amp; <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Water Savings Benchmark</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-emerald-950/40 p-6 rounded-2xl border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Water Efficiency</span>
                <p className="text-3xl font-black text-emerald-400">+22.0%</p>
                <p className="text-xs text-slate-300">255,000 Liters conserved per hectare vs conventional flood watering.</p>
              </div>

              <div className="bg-emerald-950/40 p-6 rounded-2xl border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Yield Uplift</span>
                <p className="text-3xl font-black text-white">48.4 qt/ha</p>
                <p className="text-xs text-slate-300">+5.6 qt/ha higher grain return under drought conditions.</p>
              </div>

              <div className="bg-emerald-950/40 p-6 rounded-2xl border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Net Profit Advantage</span>
                <p className="text-3xl font-black text-amber-300">+₹24,589</p>
                <p className="text-xs text-slate-300">Total expected profit: ₹1,68,904 per season for 2 ha wheat.</p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 6: Monte Carlo Risk */}
        {currentSlide === 6 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 06 • Risk Quantification</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Monte Carlo <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Downside Risk Distribution</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-emerald-950/40 p-6 rounded-2xl border-l-4 border-l-emerald-500 border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-emerald-400 uppercase font-bold">Loss Probability</span>
                <p className="text-3xl font-black text-white">0.0%</p>
                <p className="text-xs text-slate-300">Drip + Precision Fert guarantees positive profit across all 10k simulations.</p>
              </div>

              <div className="bg-emerald-950/40 p-6 rounded-2xl border-l-4 border-l-red-500 border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-red-400 uppercase font-bold">Flood Risk Baseline</span>
                <p className="text-3xl font-black text-white">14.2%</p>
                <p className="text-xs text-slate-300">Conventional flood incurs severe loss probability if rainfall drops &gt; 25%.</p>
              </div>

              <div className="bg-emerald-950/40 p-6 rounded-2xl border-l-4 border-l-amber-500 border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-amber-400 uppercase font-bold">95% Value-at-Risk</span>
                <p className="text-3xl font-black text-amber-300">₹1,32,450</p>
                <p className="text-xs text-slate-300">Worst-case 5th percentile profit remains safely above debt threshold.</p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 7: Multilingual AI */}
        {currentSlide === 7 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 07 • Generative AI &amp; Accessibility</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Context-Grounded <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Multilingual Farmer AI</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="bg-emerald-950/40 p-6 rounded-3xl border border-emerald-500/30 backdrop-blur-md space-y-3 text-xs">
                <div className="bg-emerald-950/80 p-3.5 rounded-2xl border border-emerald-500/30 text-emerald-200">
                  <strong>👨‍🌾 Farmer (Punjabi / Telugu / Hindi):</strong><br />
                  "How much water and profit will I save with Drip Irrigation for Wheat?"
                </div>
                <div className="bg-[#04140b] p-3.5 rounded-2xl border border-emerald-500/40 text-slate-200 leading-relaxed">
                  <strong>🤖 HarvestIQ AI:</strong><br />
                  "For your Patiala Loamy soil, Drip Irrigation will yield <strong>+₹24,589 extra profit</strong> and conserve 255k Liters of water with 0.0% downside loss probability."
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 backdrop-blur-md">
                  <h4 className="font-bold text-sm text-emerald-300">12 Indian Languages</h4>
                  <p className="text-xs text-slate-300">Hindi, Punjabi, Telugu, Tamil, Marathi, Bengali, Gujarati, Kannada, Malayalam, Odia, Urdu, English.</p>
                </div>
                <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 backdrop-blur-md">
                  <h4 className="font-bold text-sm text-emerald-300">Zero Hallucination Grounding</h4>
                  <p className="text-xs text-slate-300">Injected with real farm profile metrics, crop stage, and Monte Carlo numbers.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 8: Matrix */}
        {currentSlide === 8 && (
          <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 08 • Innovation Benchmark</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                How FarmFusion <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Outperforms Existing Tools</span>
              </h2>
            </div>

            <div className="bg-emerald-950/40 rounded-3xl overflow-hidden border border-emerald-500/30 backdrop-blur-md">
              <table className="w-full text-left text-xs">
                <thead className="bg-emerald-950/90 text-emerald-300 uppercase text-[11px] tracking-wider border-b border-emerald-500/20">
                  <tr>
                    <th className="p-4">Feature / Capability</th>
                    <th className="p-4">Basic Weather Apps</th>
                    <th className="p-4">Govt Advisory Portals</th>
                    <th className="p-4 text-emerald-400 font-bold bg-emerald-900/40">FarmFusion (HarvestIQ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-500/10 text-slate-300">
                  <tr>
                    <td className="p-4 font-semibold text-white">Biophysical Yield Modeling</td>
                    <td className="p-4 text-red-400">❌ None</td>
                    <td className="p-4 text-amber-400">⚠️ Static Guidelines</td>
                    <td className="p-4 text-emerald-300 font-bold bg-emerald-900/20">✅ FAO AquaCrop Physics</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-white">Monte Carlo Downside Risk</td>
                    <td className="p-4 text-red-400">❌ None</td>
                    <td className="p-4 text-red-400">❌ None</td>
                    <td className="p-4 text-emerald-300 font-bold bg-emerald-900/20">✅ 10k Stochastic Paths</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-white">Interactive What-If Simulator</td>
                    <td className="p-4 text-red-400">❌ None</td>
                    <td className="p-4 text-red-400">❌ None</td>
                    <td className="p-4 text-emerald-300 font-bold bg-emerald-900/20">✅ Instant Real-time Test</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-white">Contextual Multilingual AI</td>
                    <td className="p-4 text-red-400">❌ Generic Chat</td>
                    <td className="p-4 text-amber-400">⚠️ Call Center Only</td>
                    <td className="p-4 text-emerald-300 font-bold bg-emerald-900/20">✅ 12 Langs + Farm Memory</td>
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
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 09 • Live Deployment</span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                Production <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Cloud Architecture &amp; Live URLs</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-emerald-950/40 p-5 rounded-2xl border-t-4 border-t-emerald-500 border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Frontend Host</span>
                <h4 className="font-bold text-lg text-white">Vercel Edge</h4>
                <p className="text-xs text-slate-300">Next.js 14 App Router with Tailwind CSS &amp; TypeScript</p>
                <div className="text-[11px] text-emerald-400 font-mono">Status: Live (HTTP 200)</div>
              </div>

              <div className="bg-emerald-950/40 p-5 rounded-2xl border-t-4 border-t-teal-500 border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Backend Engine</span>
                <h4 className="font-bold text-lg text-white">Render Cloud</h4>
                <p className="text-xs text-slate-300">FastAPI with Uvicorn, Python 3.11.9, AquaCrop &amp; XGBoost</p>
                <div className="text-[11px] text-teal-400 font-mono">Status: Live &amp; Monitored</div>
              </div>

              <div className="bg-emerald-950/40 p-5 rounded-2xl border-t-4 border-t-amber-500 border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Authentication</span>
                <h4 className="font-bold text-lg text-white">Firebase OAuth</h4>
                <p className="text-xs text-slate-300">Google One-Tap Sign-In + Email Authentication</p>
                <div className="text-[11px] text-amber-400 font-mono">Project: harvestiq-f9486</div>
              </div>

              <div className="bg-emerald-950/40 p-5 rounded-2xl border-t-4 border-t-sky-500 border border-emerald-500/30 backdrop-blur-md space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Database</span>
                <h4 className="font-bold text-lg text-white">MongoDB Atlas</h4>
                <p className="text-xs text-slate-300">Farmer Profiles, Notifications &amp; Simulation History</p>
                <div className="text-[11px] text-sky-400 font-mono">Status: Connected</div>
              </div>
            </div>

            <div className="bg-emerald-950/40 p-4 rounded-2xl text-center border border-emerald-500/40">
              <p className="text-sm font-mono text-emerald-300">
                🔗 GitHub: <a href="https://github.com/Nikhilsai-9/HarvestIQ" target="_blank" className="underline hover:text-white">github.com/Nikhilsai-9/HarvestIQ</a>
              </p>
            </div>
          </div>
        )}

        {/* SLIDE 10: Conclusion */}
        {currentSlide === 10 && (
          <div className="w-full text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-center gap-6 mb-2">
              <img src="/kare-logo.png" alt="KARE" className="h-12 w-auto object-contain bg-white px-3 py-1 rounded-xl shadow-md" />
              <img src="/farmfusion-logo.png" alt="FarmFusion" className="h-12 w-auto object-contain bg-white px-4 py-1 rounded-xl shadow-md" />
              <img src="/kare-code-logo.png" alt="KARE Code" className="h-12 w-auto object-contain rounded-full shadow-md" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Slide 10 • Conclusion</span>
              <h2 className="font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
                Thank You &amp; <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Questions</span>
              </h2>
              <p className="text-base text-emerald-200/90 max-w-2xl mx-auto">
                FarmFusion bridges the gap between complex agronomic physics and actionable farming prosperity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto pt-2 text-left">
              <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 backdrop-blur-md">
                <span className="text-[11px] font-bold text-emerald-400 uppercase">Roadmap Phase 1</span>
                <h4 className="font-bold text-white text-sm mt-1">Satellite NDVI Integration</h4>
                <p className="text-xs text-slate-400 mt-1">Sentinel-2 10m multispectral vegetation health indexing.</p>
              </div>
              <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 backdrop-blur-md">
                <span className="text-[11px] font-bold text-emerald-400 uppercase">Roadmap Phase 2</span>
                <h4 className="font-bold text-white text-sm mt-1">IoT Soil Probes</h4>
                <p className="text-xs text-slate-400 mt-1">Real-time volumetric water content telemetry.</p>
              </div>
              <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 backdrop-blur-md">
                <span className="text-[11px] font-bold text-emerald-400 uppercase">Roadmap Phase 3</span>
                <h4 className="font-bold text-white text-sm mt-1">FPO Enterprise Portal</h4>
                <p className="text-xs text-slate-400 mt-1">Multi-tenant district level risk aggregation.</p>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-xs text-slate-400">
                Kalasalingam Academy of Research and Education • KARE Code Club • Department of CSE
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Controls */}
      <footer className="z-50 px-6 sm:px-10 py-3.5 flex items-center justify-between border-t border-emerald-500/10 bg-[#05140b]/90 backdrop-blur-md">
        <div className="text-xs text-slate-400 hidden sm:block">
          Use <kbd className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-mono">←</kbd> <kbd className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-mono">→</kbd> or Click Next
        </div>

        {/* Progress Indicator Dots */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {Array.from({ length: totalSlides }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setCurrentSlide(num)}
              className={`transition-all duration-300 rounded-full ${
                num === currentSlide
                  ? "w-6 h-2 bg-emerald-400 shadow-md shadow-emerald-400/50"
                  : "w-2 h-2 bg-emerald-950 hover:bg-emerald-700"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 1}
            className="px-4 py-1.5 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition disabled:opacity-40 flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides}
            className="px-5 py-1.5 rounded-xl bg-[#0a8053] hover:bg-[#086c46] text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition disabled:opacity-40 flex items-center gap-1 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
