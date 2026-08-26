"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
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
      <div className="fixed top-[-5%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-emerald-100/70 blur-[100px] pointer-events-none" />
      <div className="fixed bottom-[-5%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-teal-100/60 blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="z-50 px-8 py-3 flex items-center justify-between border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-2xs">
        <div className="flex items-center gap-4">
          <img src="/kare-logo.png" alt="KARE" className="h-9 w-auto object-contain" />
          <img src="/kare-code-logo.png" alt="KARE Code" className="h-9 w-auto object-contain rounded-full" />
          <div className="h-5 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0a8053] animate-pulse"></span>
            <span className="font-extrabold text-xs sm:text-sm tracking-wide text-slate-800 hidden sm:inline">
              FARMFUSION <span className="text-[#0a8053]">• HarvestIQ</span>
            </span>
          </div>
          <a
            href="https://harvest-iq-tan.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-[#065f46] text-xs font-bold hover:bg-emerald-100 transition shadow-2xs"
          >
            <span>🌐 Live App: harvest-iq-tan.vercel.app</span>
            <ExternalLink className="w-3 h-3" />
          </a>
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
      <main className="flex-1 flex items-center justify-center p-6 sm:p-10 relative z-20 max-w-7xl mx-auto w-full">
        {/* SLIDE 1: Title */}
        {currentSlide === 1 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
              <div className="flex items-center gap-5">
                <img src="/kare-logo.png" alt="KARE" className="h-14 w-auto object-contain" />
                <img src="/kare-code-logo.png" alt="KARE Code" className="h-14 w-auto object-contain rounded-full" />
                <img src="/farmfusion-logo.png" alt="FarmFusion" className="h-12 w-auto object-contain border border-slate-200 rounded-xl px-3 py-1 bg-white shadow-2xs" />
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#065f46] border border-emerald-200 text-xs font-bold uppercase tracking-wider">
                  🌱 Project Presentation 2 • Capstone Review
                </span>
                <p className="text-xs font-semibold text-slate-500 mt-1">Kalasalingam Academy of Research and Education (KARE)</p>
              </div>
            </div>

            <div className="my-auto text-center space-y-3 py-2">
              <h1 className="font-extrabold text-5xl sm:text-6xl text-slate-900 tracking-tight leading-tight">
                FARMFUSION <span className="text-[#0a8053]">(HarvestIQ)</span>
              </h1>
              <p className="font-bold text-xl sm:text-2xl text-slate-700 max-w-4xl mx-auto">
                Agricultural Decision Intelligence: Biophysical Yield Physics, Downside Risk Modeling &amp; Multilingual AI
              </p>
              <div className="flex items-center justify-center gap-3 pt-1">
                <a
                  href="https://harvest-iq-tan.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#0a8053] text-white text-xs font-bold shadow-sm hover:bg-[#086c46] transition"
                >
                  <span>🚀 Open Live Deployment: https://harvest-iq-tan.vercel.app/</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
              <div className="bg-white p-4 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0a8053] block mb-1">Project Lead</span>
                <p className="text-sm font-black text-slate-900">Nikhil Sai</p>
                <p className="text-xs font-semibold text-slate-600">Reg No: 99220040854</p>
                <p className="text-[11px] text-slate-400">Full-Stack &amp; ML Architect</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border-l-4 border-l-teal-600 border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700 block mb-1">Department</span>
                <p className="text-sm font-black text-slate-900">Computer Science &amp; Engg.</p>
                <p className="text-xs font-semibold text-slate-600">School of Computing</p>
                <p className="text-[11px] text-slate-400">KARE Code Club</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 block mb-1">Evaluation Phase</span>
                <p className="text-sm font-black text-slate-900">Review 2 (Mid-Term)</p>
                <p className="text-xs font-semibold text-slate-600">Decision Intelligence Platform</p>
                <p className="text-[11px] text-slate-400">Production Deployed</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border-l-4 border-l-sky-600 border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-700 block mb-1">Core Stack</span>
                <p className="text-sm font-black text-slate-900">FastAPI • AquaCrop • Next.js</p>
                <p className="text-xs font-semibold text-slate-600">Monte Carlo (10k) • Gemini AI</p>
                <p className="text-[11px] text-slate-400">Firebase &amp; MongoDB Atlas</p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 2: Problem Statement */}
        {currentSlide === 2 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 02 • Problem Statement</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Why Indian Agriculture Needs <span className="text-[#0a8053]">Decision Intelligence</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">Context: Smallholder Risk &amp; Uncertainty</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-auto">
              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-red-500 border border-slate-200 shadow-2xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold text-base">🌧️</div>
                  <span className="text-xs font-extrabold text-red-600 bg-red-50 px-2.5 py-1 rounded-lg">High Impact</span>
                </div>
                <h3 className="font-extrabold text-lg text-slate-900">Climate Volatility</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Monsoon delays and dry spells during vegetative root initiation cause up to <strong>40% sudden yield loss</strong> under flood irrigation without timely biophysical warnings.
                </p>
                <div className="text-xs text-red-700 font-bold bg-red-50 p-2 rounded-xl border border-red-100">
                  📊 +28% variability in Kharif rainfall normals
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-amber-500 border border-slate-200 shadow-2xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-base">💸</div>
                  <span className="text-xs font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">Margin Squeeze</span>
                </div>
                <h3 className="font-extrabold text-lg text-slate-900">Input Cost Shocks</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Rising fertilizer and diesel expenses squeeze margins. Over-watering causes deep nitrogen leaching with zero incremental yield return.
                </p>
                <div className="text-xs text-amber-800 font-bold bg-amber-50 p-2 rounded-xl border border-amber-100">
                  ⚡ 35% input capital wasted on over-watering
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-[#0a8053] border border-slate-200 shadow-2xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#0a8053] flex items-center justify-center font-bold text-base">🎯</div>
                  <span className="text-xs font-extrabold text-[#065f46] bg-emerald-50 px-2.5 py-1 rounded-lg">Missing Tool</span>
                </div>
                <h3 className="font-extrabold text-lg text-slate-900">The "Intuition Trap"</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Farmers rely on uncalibrated guesswork because existing apps only provide static weather forecasts with <strong>zero downside financial risk modeling</strong>.
                </p>
                <div className="text-xs text-[#065f46] font-bold bg-emerald-50 p-2 rounded-xl border border-emerald-200">
                  💡 Zero quantitative what-if simulations in existing apps
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold text-slate-800">Key Research Question:</span>
              <span>How can we give smallholders institutional-grade decision simulation before they spend a single rupee?</span>
            </div>
          </div>
        )}

        {/* SLIDE 3 to 10 follow unified rich structure */}
        {currentSlide === 3 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 03 • The Solution</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  FarmFusion: <span className="text-[#0a8053]">Tri-Pillar Decision Intelligence</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">Biophysics + Stochastics + AI</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-auto">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-emerald-400 transition">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0a8053] flex items-center justify-center font-bold text-lg">🌱</div>
                <span className="text-[10px] font-extrabold text-[#0a8053] uppercase tracking-wider block">Pillar 1 • Biophysics</span>
                <h3 className="font-extrabold text-lg text-slate-900">FAO AquaCrop Physics</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  FAO-56 Penman-Monteith ET₀ calculations parameterized for 6 Indian soil textures (Loamy, Clay, Sandy, Black Cotton, Alluvial, Red).
                </p>
                <div className="text-xs font-bold text-emerald-900 bg-emerald-50 p-2 rounded-xl">
                  ✓ Physical Moisture Retention Curves (FC &amp; PWP)
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-teal-400 transition">
                <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-lg">🎲</div>
                <span className="text-[10px] font-extrabold text-teal-700 uppercase tracking-wider block">Pillar 2 • Risk Engine</span>
                <h3 className="font-extrabold text-lg text-slate-900">Monte Carlo Risk Engine</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Executes 10,000 stochastic simulation iterations per scenario to calculate <strong>Probability of Loss</strong> and <strong>Value-at-Risk (VaR 95%)</strong>.
                </p>
                <div className="text-xs font-bold text-teal-900 bg-teal-50 p-2 rounded-xl">
                  ✓ Gaussian Climate Shocks &amp; Price Distributions
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-sky-400 transition">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-lg">🤖</div>
                <span className="text-[10px] font-extrabold text-sky-700 uppercase tracking-wider block">Pillar 3 • Generative AI</span>
                <h3 className="font-extrabold text-lg text-slate-900">Multilingual Farmer AI</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Google Gemini LLM grounded in the farmer's actual soil texture, location, and simulation metrics in 12 Indian languages.
                </p>
                <div className="text-xs font-bold text-sky-900 bg-sky-50 p-2 rounded-xl">
                  ✓ Context-Grounded Advisory in 12 Indian Languages
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs font-bold text-[#065f46] flex items-center justify-between">
              <span>🎯 Quantified recommendations with Net Advantage scores in Rupees.</span>
              <span>Sub-200ms Response Time</span>
            </div>
          </div>
        )}

        {/* SLIDE 4: Pipeline */}
        {currentSlide === 4 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 04 • System Architecture</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  End-to-End <span className="text-[#0a8053]">Data &amp; Inference Pipeline</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">High-Throughput Micro-Architecture</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-2xs space-y-4 my-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="w-7 h-7 rounded-full bg-[#0a8053] text-white font-bold text-xs flex items-center justify-center mx-auto">1</span>
                  <h4 className="font-bold text-sm text-slate-900">Farmer Onboarding</h4>
                  <p className="text-[11px] text-slate-500">Location Geocoding, Soil Texture, Crop, Field Area &amp; Irrigation</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="w-7 h-7 rounded-full bg-[#0a8053] text-white font-bold text-xs flex items-center justify-center mx-auto">2</span>
                  <h4 className="font-bold text-sm text-slate-900">Climate &amp; Physics</h4>
                  <p className="text-[11px] text-slate-500">Open-Meteo 80-Yr Normals + AquaCrop Soil Moisture Retention Curve</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="w-7 h-7 rounded-full bg-[#0a8053] text-white font-bold text-xs flex items-center justify-center mx-auto">3</span>
                  <h4 className="font-bold text-sm text-slate-900">Stochastic Engine</h4>
                  <p className="text-[11px] text-slate-500">Monte Carlo 10k Paths + XGBoost Yield Regressor + Profit Model</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="w-7 h-7 rounded-full bg-[#0a8053] text-white font-bold text-xs flex items-center justify-center mx-auto">4</span>
                  <h4 className="font-bold text-sm text-slate-900">Actionable Output</h4>
                  <p className="text-[11px] text-slate-500">Winner Strategy, Decision Audit Table, Multilingual AI Explanations</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1 text-xs">
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[#065f46] font-bold text-center">⚡ FastAPI Async Core</div>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[#065f46] font-bold text-center">⏱️ Latency: &lt; 180 ms</div>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[#065f46] font-bold text-center">🔒 Firebase Google OAuth</div>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[#065f46] font-bold text-center">📦 MongoDB Atlas Storage</div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold text-slate-800">Deployment Live URL:</span>
              <a href="https://harvest-iq-tan.vercel.app/" target="_blank" rel="noreferrer" className="text-[#0a8053] font-bold underline">https://harvest-iq-tan.vercel.app/</a>
            </div>
          </div>
        )}

        {/* SLIDE 5: Yield & Water */}
        {currentSlide === 5 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 05 • Simulation Analytics</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Biophysical Yield &amp; <span className="text-[#0a8053]">Water Savings Benchmark</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">Wheat (Rabi Season) • 6 Soil Textures</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-auto">
              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Water Efficiency</span>
                <p className="text-3xl font-black text-[#0a8053]">+22.0%</p>
                <p className="text-xs text-slate-500">255,000 Liters conserved per hectare vs conventional flood watering.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-slate-800 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Yield Uplift</span>
                <p className="text-3xl font-black text-slate-900">48.4 qt/ha</p>
                <p className="text-xs text-slate-500">+5.6 qt/ha higher grain return under drought conditions.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Net Profit Advantage</span>
                <p className="text-3xl font-black text-amber-600">+₹24,589</p>
                <p className="text-xs text-slate-500">Total expected profit: ₹1,68,904 per season for 2 ha wheat.</p>
              </div>
            </div>

            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs font-bold text-[#065f46] flex items-center justify-between">
              <span>✨ Finding: Precision Drip prevents vegetative water stress during crown root initiation, maximizing fertilizer uptake.</span>
              <span>Verified on Patiala Loamy Soil</span>
            </div>
          </div>
        )}

        {/* SLIDE 6: Monte Carlo Risk */}
        {currentSlide === 6 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 06 • Risk Quantification</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Monte Carlo <span className="text-[#0a8053]">Downside Risk Distribution</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">10,000 Iteration Stochastic Model</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-auto">
              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-[#0a8053] uppercase font-bold">Loss Probability</span>
                <p className="text-3xl font-black text-slate-900">0.0% (Zero Risk)</p>
                <p className="text-xs text-slate-500">Drip + Precision Fert guarantees positive profit across all 10k simulations.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-red-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-red-600 uppercase font-bold">Flood Risk Baseline</span>
                <p className="text-3xl font-black text-slate-900">14.2% Ruin Risk</p>
                <p className="text-xs text-slate-500">Conventional flood incurs severe loss probability if rainfall drops &gt; 25%.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-amber-600 uppercase font-bold">95% Value-at-Risk</span>
                <p className="text-3xl font-black text-amber-600">₹1,32,450</p>
                <p className="text-xs text-slate-500">Worst-case 5th percentile profit remains safely above debt threshold.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700 flex items-center justify-between">
              <span className="font-bold">Risk Takeaway:</span>
              <span>Drip + Precision Fert completely eliminates catastrophic downside loss even under 80-year drought extremes.</span>
            </div>
          </div>
        )}

        {/* SLIDE 7: Multilingual AI */}
        {currentSlide === 7 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 07 • Generative AI &amp; Accessibility</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Context-Grounded <span className="text-[#0a8053]">Multilingual Farmer AI</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">12 Indian Languages • Zero Hallucination</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-auto">
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-2xs space-y-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-slate-800">
                  <strong>👨‍🌾 Farmer (Punjabi / Telugu / Hindi):</strong><br />
                  "ਮੇਰੀ 2 ਹੈਕਟੇਅਰ ਕਣਕ ਲਈ ਡ੍ਰਿੱਪ ਸਿੰਚਾਈ ਨਾਲ ਕਿੰਨਾ ਮੁਨਾਫਾ ਵਧੇਗਾ?"
                </div>
                <div className="bg-emerald-50/80 p-3 rounded-2xl border border-emerald-200 text-[#065f46] leading-relaxed">
                  <strong>🤖 HarvestIQ AI:</strong><br />
                  "ਤੁਹਾਡੇ ਪਟਿਆਲਾ ਫਾਰਮ ਲਈ, ਡ੍ਰਿੱਪ ਸਿੰਚਾਈ ਨਾਲ <strong>₹24,589 ਦਾ ਵਾਧੂ ਸ਼ੁੱਧ ਮੁਨਾਫਾ</strong> ਹੋਵੇਗਾ ਅਤੇ 22% ਪਾਣੀ ਦੀ ਬਚਤ ਹੋਵੇਗੀ। ਨਾਈਟ੍ਰੋਜਨ ਦੀ ਕੁਸ਼ਲਤਾ 90% ਰਹੇਗੀ।"
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <h4 className="font-bold text-sm text-[#0a8053]">12 Indian Languages Supported</h4>
                  <p className="text-xs text-slate-500">Hindi, Punjabi, Telugu, Tamil, Marathi, Bengali, Gujarati, Kannada, Malayalam, Odia, Urdu, English.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <h4 className="font-bold text-sm text-[#0a8053]">Zero Hallucination Grounding</h4>
                  <p className="text-xs text-slate-500">Injected with real farm profile metrics, crop stage, and Monte Carlo numbers.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
              <span className="font-bold text-slate-800">Try AI Assistant:</span>
              <a href="https://harvest-iq-tan.vercel.app/" target="_blank" rel="noreferrer" className="text-[#0a8053] font-bold underline">Click "Ask HarvestIQ" on Live Website ↗</a>
            </div>
          </div>
        )}

        {/* SLIDE 8: Matrix */}
        {currentSlide === 8 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 08 • Innovation Benchmark</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  How FarmFusion <span className="text-[#0a8053]">Outperforms Existing Tools</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">Competitive Benchmark Matrix</span>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-2xs my-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 uppercase text-[11px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Capability / Feature</th>
                    <th className="p-3.5">Basic Weather Apps</th>
                    <th className="p-3.5">Govt Advisory Portals</th>
                    <th className="p-3.5 text-[#0a8053] font-extrabold bg-emerald-50">FarmFusion (HarvestIQ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900">Biophysical Yield Modeling</td>
                    <td className="p-3.5 text-red-500">❌ None</td>
                    <td className="p-3.5 text-amber-600">⚠️ Static Guidelines</td>
                    <td className="p-3.5 text-[#0a8053] font-bold bg-emerald-50/50">✅ FAO AquaCrop Physics</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900">Monte Carlo Downside Risk</td>
                    <td className="p-3.5 text-red-500">❌ None</td>
                    <td className="p-3.5 text-red-500">❌ None</td>
                    <td className="p-3.5 text-[#0a8053] font-bold bg-emerald-50/50">✅ 10k Stochastic Paths</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900">Interactive What-If Simulator</td>
                    <td className="p-3.5 text-red-500">❌ None</td>
                    <td className="p-3.5 text-red-500">❌ None</td>
                    <td className="p-3.5 text-[#0a8053] font-bold bg-emerald-50/50">✅ Instant Real-time Test</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900">Contextual Multilingual AI</td>
                    <td className="p-3.5 text-red-500">❌ Generic Chat</td>
                    <td className="p-3.5 text-amber-600">⚠️ Call Center Only</td>
                    <td className="p-3.5 text-[#0a8053] font-bold bg-emerald-50/50">✅ 12 Langs + Farm Memory</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
              <span className="font-bold text-slate-800">Competitive Edge:</span>
              <span>Only platform combining Soil-Physics, Value-at-Risk calculations, and Multilingual LLM in a single dashboard.</span>
            </div>
          </div>
        )}

        {/* SLIDE 9: Deployment */}
        {currentSlide === 9 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 09 • Live Deployment</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Production <span className="text-[#0a8053]">Cloud Architecture &amp; Live URLs</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">100% Live &amp; Verified</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 my-auto">
              <div className="bg-white p-4 rounded-2xl border-t-4 border-t-emerald-500 border border-slate-200 shadow-2xs space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Frontend Host</span>
                <h4 className="font-bold text-base text-slate-900">Vercel Edge</h4>
                <p className="text-xs text-slate-500">Next.js 14 App Router, Tailwind CSS &amp; TypeScript</p>
                <div className="text-xs text-[#0a8053] font-bold">
                  🌐 <a href="https://harvest-iq-tan.vercel.app/" target="_blank" rel="noreferrer" className="underline">harvest-iq-tan.vercel.app</a>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border-t-4 border-t-teal-500 border border-slate-200 shadow-2xs space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Backend Engine</span>
                <h4 className="font-bold text-base text-slate-900">Render Cloud</h4>
                <p className="text-xs text-slate-500">FastAPI, Python 3.11.9, AquaCrop &amp; XGBoost</p>
                <div className="text-xs text-teal-700 font-bold">
                  ⚡ <a href="https://harvestiq-8x2i.onrender.com" target="_blank" rel="noreferrer" className="underline">harvestiq-8x2i.onrender.com</a>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border-t-4 border-t-amber-500 border border-slate-200 shadow-2xs space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Authentication</span>
                <h4 className="font-bold text-base text-slate-900">Firebase OAuth</h4>
                <p className="text-xs text-slate-500">Google One-Tap Sign-In + Email Auth</p>
                <div className="text-xs text-amber-700 font-bold">Project: harvestiq-f9486</div>
              </div>

              <div className="bg-white p-4 rounded-2xl border-t-4 border-t-sky-500 border border-slate-200 shadow-2xs space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Database</span>
                <h4 className="font-bold text-base text-slate-900">MongoDB Atlas</h4>
                <p className="text-xs text-slate-500">Profiles, Notifications &amp; Simulation History</p>
                <div className="text-xs text-sky-700 font-bold">Status: Connected</div>
              </div>
            </div>

            <div className="bg-emerald-50/50 p-3 rounded-2xl border border-emerald-300 flex items-center justify-between text-xs">
              <span className="font-mono text-[#065f46]">🔗 GitHub: <a href="https://github.com/Nikhilsai-9/HarvestIQ" target="_blank" rel="noreferrer" className="underline font-bold">github.com/Nikhilsai-9/HarvestIQ</a></span>
              <span className="font-bold text-[#0a8053]">🚀 Live Production Demo Ready</span>
            </div>
          </div>
        )}

        {/* SLIDE 10: Conclusion */}
        {currentSlide === 10 && (
          <div className="w-full h-full flex flex-col justify-between py-1 text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2 text-left">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 10 • Conclusion</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Thank You &amp; <span className="text-[#0a8053]">Questions</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">Future Roadmap &amp; Q&amp;A</span>
            </div>

            <div className="my-auto space-y-4">
              <div className="flex items-center justify-center gap-6">
                <img src="/kare-logo.png" alt="KARE" className="h-12 w-auto object-contain" />
                <img src="/farmfusion-logo.png" alt="FarmFusion" className="h-12 w-auto object-contain border border-slate-200 rounded-xl px-3 py-1 bg-white shadow-xs" />
                <img src="/kare-code-logo.png" alt="KARE Code" className="h-12 w-auto object-contain rounded-full" />
              </div>

              <p className="text-base font-bold text-slate-700 max-w-2xl mx-auto">
                FarmFusion bridges the gap between complex agronomic physics and actionable smallholder prosperity.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto text-left">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-[10px] font-extrabold text-[#0a8053] uppercase">Roadmap Phase 1</span>
                  <h4 className="font-bold text-slate-900 text-sm mt-1">Satellite NDVI Integration</h4>
                  <p className="text-xs text-slate-500 mt-1">Sentinel-2 10m multispectral vegetation health indexing.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-[10px] font-extrabold text-[#0a8053] uppercase">Roadmap Phase 2</span>
                  <h4 className="font-bold text-slate-900 text-sm mt-1">IoT Soil Moisture Probes</h4>
                  <p className="text-xs text-slate-500 mt-1">Real-time volumetric water content telemetry.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <span className="text-[10px] font-extrabold text-[#0a8053] uppercase">Roadmap Phase 3</span>
                  <h4 className="font-bold text-slate-900 text-sm mt-1">FPO Enterprise Portal</h4>
                  <p className="text-xs text-slate-500 mt-1">Multi-tenant district level risk aggregation.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold text-slate-800">Kalasalingam Academy of Research and Education • Dept of CSE</span>
              <a href="https://harvest-iq-tan.vercel.app/" target="_blank" rel="noreferrer" className="text-[#0a8053] font-bold underline">https://harvest-iq-tan.vercel.app/</a>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <footer className="z-50 px-8 py-3 flex items-center justify-between border-t border-slate-200/80 bg-white/95 backdrop-blur-md shadow-2xs">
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
