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
      <header className="z-50 px-8 py-2.5 flex items-center justify-between border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-2xs">
        <div className="flex items-center gap-4">
          <img src="/kare-logo.png" alt="KARE" className="h-9 w-auto object-contain" />
          <img src="/kare-code-logo.png" alt="KARE Code" className="h-9 w-auto object-contain rounded-full" />
          <div className="h-5 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0a8053] animate-pulse"></span>
            <span className="font-extrabold text-xs sm:text-sm tracking-wide text-slate-800 hidden sm:inline">
              FARMFUSION <span className="text-[#0a8053]">• HarvestIQ</span>
            </span>
            <span className="bg-[#0a8053] text-white text-[11px] font-extrabold px-2 py-0.5 rounded-md">TEAM 45</span>
          </div>
          <a
            href="https://harvest-iq-tan.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-[#065f46] text-xs font-bold hover:bg-emerald-100 transition shadow-2xs"
          >
            <span>🌐 Live: harvest-iq-tan.vercel.app</span>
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
        {/* SLIDE 1: Title & Team 45 */}
        {currentSlide === 1 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div className="flex items-center gap-6">
                <img src="/kare-logo.png" alt="KARE" className="h-14 w-auto object-contain drop-shadow-xs" />
                <img src="/kare-code-logo.png" alt="KARE Code" className="h-14 w-auto object-contain rounded-full drop-shadow-xs" />
                <img src="/farmfusion-logo.png" alt="FarmFusion" className="h-12 w-auto object-contain border border-slate-200 rounded-xl px-3 py-1 bg-white shadow-2xs" />
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-[#065f46] border border-emerald-300 text-xs font-extrabold uppercase tracking-wider">
                  <span>🌱 CAPSTONE REVIEW 2</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0a8053]"></span>
                  <span>TEAM ID: 45</span>
                </div>
                <p className="text-xs font-bold text-slate-500 mt-1">Kalasalingam Academy of Research and Education • Dept. of CSE</p>
              </div>
            </div>

            <div className="my-auto text-center space-y-3 py-1">
              <div className="inline-block px-4 py-1 rounded-full bg-slate-100 border border-slate-300 text-xs font-bold text-slate-700 uppercase tracking-widest">
                Agricultural Decision Intelligence Platform
              </div>
              <h1 className="font-extrabold text-5xl sm:text-6xl text-slate-900 tracking-tight leading-tight">
                FARMFUSION <span className="text-[#0a8053]">(HarvestIQ)</span>
              </h1>
              <p className="font-extrabold text-xl sm:text-2xl text-slate-700 max-w-4xl mx-auto">
                Biophysical Yield Physics, Monte Carlo Downside Risk &amp; Multilingual AI Advisory
              </p>
              <div className="pt-1">
                <a
                  href="https://harvest-iq-tan.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#0a8053] text-white text-sm font-bold shadow-md hover:bg-[#086c46] transition"
                >
                  <span>🚀 Launch Live Deployment: https://harvest-iq-tan.vercel.app/</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs font-extrabold text-slate-500 uppercase tracking-wider px-1">
                <span>Project Team 45 • Department of Computer Science &amp; Engineering</span>
                <span className="text-[#0a8053] font-bold">School of Computing</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-white p-4 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0a8053] block mb-0.5">Team Lead</span>
                  <p className="text-base font-black text-slate-900">Nikhil Sai</p>
                  <p className="text-xs font-bold text-slate-700 font-mono mt-0.5">ID: 99240040748</p>
                  <p className="text-[11px] text-slate-500 font-medium mt-1">Full-Stack &amp; ML Architecture</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border-l-4 border-l-teal-600 border border-slate-200 shadow-2xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700 block mb-0.5">Team Member</span>
                  <p className="text-base font-black text-slate-900">Navadeep</p>
                  <p className="text-xs font-bold text-slate-700 font-mono mt-0.5">ID: 99240040510</p>
                  <p className="text-[11px] text-slate-500 font-medium mt-1">Backend &amp; API Integration</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 block mb-0.5">Team Member</span>
                  <p className="text-base font-black text-slate-900">Kowshik</p>
                  <p className="text-xs font-bold text-slate-700 font-mono mt-0.5">ID: 99240040758</p>
                  <p className="text-[11px] text-slate-500 font-medium mt-1">Biophysical Models &amp; Physics</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border-l-4 border-l-sky-600 border border-slate-200 shadow-2xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-700 block mb-0.5">Team Member</span>
                  <p className="text-base font-black text-slate-900">Balaji</p>
                  <p className="text-xs font-bold text-slate-700 font-mono mt-0.5">ID: 99240040505</p>
                  <p className="text-[11px] text-slate-500 font-medium mt-1">Frontend &amp; UX Analytics</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Slides 2 to 10 */}
        {currentSlide === 2 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 02 • Problem Statement</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Why Indian Agriculture Needs <span className="text-[#0a8053]">Decision Intelligence</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">Team 45 • Review 2</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-auto">
              <div className="bg-white p-6 rounded-2xl border-t-4 border-t-red-500 border border-slate-200 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold text-xl">🌧️</div>
                  <span className="text-xs font-extrabold text-red-600 bg-red-50 px-3 py-1 rounded-lg">High Impact Risk</span>
                </div>
                <h3 className="font-extrabold text-xl text-slate-900">Climate Volatility</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Monsoon delays and dry spells during vegetative crown root initiation cause up to <strong>40% sudden yield loss</strong> under flood irrigation without timely biophysical warnings.
                </p>
                <div className="text-xs text-red-800 font-extrabold bg-red-50 p-2.5 rounded-xl border border-red-100">
                  📊 +28% variability in Kharif &amp; Rabi rainfall normals
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border-t-4 border-t-amber-500 border border-slate-200 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xl">💸</div>
                  <span className="text-xs font-extrabold text-amber-700 bg-amber-50 px-3 py-1 rounded-lg">Capital Drain</span>
                </div>
                <h3 className="font-extrabold text-xl text-slate-900">Input Cost Shocks</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Rising fertilizer and diesel prices squeeze margins. Over-watering causes deep nitrogen leaching into groundwater with zero incremental return.
                </p>
                <div className="text-xs text-amber-800 font-extrabold bg-amber-50 p-2.5 rounded-xl border border-amber-100">
                  ⚡ 35% input capital wasted on uncalibrated irrigation
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border-t-4 border-t-[#0a8053] border border-slate-200 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0a8053] flex items-center justify-center font-bold text-xl">🎯</div>
                  <span className="text-xs font-extrabold text-[#065f46] bg-emerald-50 px-3 py-1 rounded-lg">Missing Tool</span>
                </div>
                <h3 className="font-extrabold text-xl text-slate-900">The "Intuition Trap"</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Farmers lack quantitative tools to simulate: <em>"If rainfall drops 20% and fertilizer rises 15%, will Drip Irrigation protect my seasonal profit?"</em>
                </p>
                <div className="text-xs text-[#065f46] font-extrabold bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  💡 Zero downside financial risk modeling in existing apps
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Key Research Objective: Provide institutional-grade decision simulation before a farmer spends a single rupee.</span>
              <span className="text-[#0a8053]">Team 45 • Kalasalingam University</span>
            </div>
          </div>
        )}

        {currentSlide === 3 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 03 • The Solution</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  FarmFusion: <span className="text-[#0a8053]">Tri-Pillar Decision Intelligence</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">Team 45 Architecture</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-auto">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-emerald-400 transition">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0a8053] flex items-center justify-center font-bold text-xl">🌱</div>
                <span className="text-[11px] font-black text-[#0a8053] uppercase tracking-wider block">Pillar 1 • Biophysics</span>
                <h3 className="font-extrabold text-xl text-slate-900">FAO AquaCrop Physics</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Standardized FAO-56 Penman-Monteith ET₀ calculations parameterized for 6 Indian soil textures (Loamy, Clay, Sandy, Black Cotton, Alluvial, Red).
                </p>
                <div className="text-xs font-extrabold text-emerald-900 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  ✓ Field Capacity (FC) &amp; Permanent Wilting Point (PWP)
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-teal-400 transition">
                <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-xl">🎲</div>
                <span className="text-[11px] font-black text-teal-700 uppercase tracking-wider block">Pillar 2 • Risk Modeling</span>
                <h3 className="font-extrabold text-xl text-slate-900">Monte Carlo Risk Engine</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Executes 10,000 stochastic simulation iterations per scenario to calculate <strong>Probability of Loss</strong> and <strong>Value-at-Risk (VaR 95%)</strong>.
                </p>
                <div className="text-xs font-extrabold text-teal-900 bg-teal-50 p-2.5 rounded-xl border border-teal-200">
                  ✓ 10,000 Gaussian Shocks &amp; Market Price Volatility
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3 hover:border-sky-400 transition">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xl">🤖</div>
                <span className="text-[11px] font-black text-sky-700 uppercase tracking-wider block">Pillar 3 • Generative AI</span>
                <h3 className="font-extrabold text-xl text-slate-900">Multilingual Farmer AI</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Google Gemini LLM grounded in the farmer's actual soil texture, location, and simulation metrics in 12 Indian languages.
                </p>
                <div className="text-xs font-extrabold text-sky-900 bg-sky-50 p-2.5 rounded-xl border border-sky-200">
                  ✓ Native Voice &amp; Text in 12 Indian Languages
                </div>
              </div>
            </div>

            <div className="bg-emerald-50/80 p-3.5 rounded-2xl border border-emerald-200 flex items-center justify-between text-xs text-emerald-950 font-bold">
              <span>🎯 Result: Quantified recommendations with Net Advantage scores in Rupees and zero ungrounded advice.</span>
              <span className="text-[#0a8053]">Sub-200ms Execution Time</span>
            </div>
          </div>
        )}

        {currentSlide === 4 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 04 • System Architecture</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  End-to-End <span className="text-[#0a8053]">Data &amp; Inference Pipeline</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">High-Throughput Micro-Architecture</span>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4 my-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-8 h-8 rounded-full bg-[#0a8053] text-white font-black text-sm flex items-center justify-center mx-auto shadow-xs">1</span>
                  <h4 className="font-extrabold text-base text-slate-900">Farmer Onboarding</h4>
                  <p className="text-xs text-slate-600">Location Geocoding, Soil Texture, Crop, Land Area &amp; Baseline Irrigation</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-8 h-8 rounded-full bg-[#0a8053] text-white font-black text-sm flex items-center justify-center mx-auto shadow-xs">2</span>
                  <h4 className="font-extrabold text-base text-slate-900">Climate &amp; Physics</h4>
                  <p className="text-xs text-slate-600">Open-Meteo 80-Yr Normals + AquaCrop Soil Moisture Retention Curve</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-8 h-8 rounded-full bg-[#0a8053] text-white font-black text-sm flex items-center justify-center mx-auto shadow-xs">3</span>
                  <h4 className="font-extrabold text-base text-slate-900">Stochastic Engine</h4>
                  <p className="text-xs text-slate-600">Monte Carlo 10k Paths + XGBoost Yield Regressor + Profit Model</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="w-8 h-8 rounded-full bg-[#0a8053] text-white font-black text-sm flex items-center justify-center mx-auto shadow-xs">4</span>
                  <h4 className="font-extrabold text-base text-slate-900">Actionable Output</h4>
                  <p className="text-xs text-slate-600">Winner Strategy, Decision Audit Table, Multilingual AI Explanations</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 text-xs">
                <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-[#065f46] font-extrabold text-center">⚡ FastAPI Async Core</div>
                <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-[#065f46] font-extrabold text-center">⏱️ Latency: &lt; 180 ms</div>
                <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-[#065f46] font-extrabold text-center">🔒 Firebase Google OAuth</div>
                <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-[#065f46] font-extrabold text-center">📦 MongoDB Atlas Storage</div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold text-slate-800">Deployment Live URL:</span>
              <a href="https://harvest-iq-tan.vercel.app/" target="_blank" rel="noreferrer" className="text-[#0a8053] font-bold underline">https://harvest-iq-tan.vercel.app/</a>
            </div>
          </div>
        )}

        {currentSlide === 5 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 05 • Simulation Analytics</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Biophysical Yield &amp; <span className="text-[#0a8053]">Water Savings Benchmark</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">Wheat (Rabi Season) • 6 Soil Textures</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-auto">
              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-extrabold">Water Efficiency</span>
                <p className="text-4xl font-black text-[#0a8053]">+22.0%</p>
                <p className="text-xs text-slate-600">255,000 Liters conserved per hectare vs conventional flood watering.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-slate-800 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-extrabold">Yield Uplift</span>
                <p className="text-4xl font-black text-slate-900">48.4 qt/ha</p>
                <p className="text-xs text-slate-600">+5.6 qt/ha higher grain return under drought conditions.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-extrabold">Net Profit Advantage</span>
                <p className="text-4xl font-black text-amber-600">+₹24,589</p>
                <p className="text-xs text-slate-600">Total expected profit: ₹1,68,904 per season for 2 ha wheat.</p>
              </div>
            </div>

            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs font-bold text-[#065f46] flex items-center justify-between">
              <span>✨ Finding: Precision Drip prevents vegetative water stress during crown root initiation, maximizing fertilizer uptake.</span>
              <span>Verified on Patiala Loamy Soil</span>
            </div>
          </div>
        )}

        {currentSlide === 6 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 06 • Risk Quantification</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Monte Carlo <span className="text-[#0a8053]">Downside Risk Distribution</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">10,000 Iteration Stochastic Model</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-auto">
              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-[#0a8053] uppercase font-extrabold">Loss Probability</span>
                <p className="text-4xl font-black text-slate-900">0.0% (Zero)</p>
                <p className="text-xs text-slate-600">Drip + Precision Fert guarantees positive profit across all 10k simulations.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-red-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-red-600 uppercase font-extrabold">Flood Risk Baseline</span>
                <p className="text-4xl font-black text-slate-900">14.2% Risk</p>
                <p className="text-xs text-slate-600">Conventional flood incurs severe loss probability if rainfall drops &gt; 25%.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-amber-600 uppercase font-extrabold">95% Value-at-Risk</span>
                <p className="text-4xl font-black text-amber-600">₹1,32,450</p>
                <p className="text-xs text-slate-600">Worst-case 5th percentile profit remains safely above debt threshold.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700 flex items-center justify-between">
              <span className="font-bold">Risk Takeaway:</span>
              <span>Drip + Precision Fert completely eliminates catastrophic downside loss even under 80-year drought extremes.</span>
            </div>
          </div>
        )}

        {currentSlide === 7 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 07 • Generative AI &amp; Accessibility</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Context-Grounded <span className="text-[#0a8053]">Multilingual Farmer AI</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">12 Indian Languages • Zero Hallucination</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-auto">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-3.5 text-xs sm:text-sm">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-slate-800">
                  <strong>👨‍🌾 Farmer (Punjabi / Telugu / Hindi):</strong><br />
                  "ਮੇਰੀ 2 ਹੈਕਟੇਅਰ ਕਣਕ ਲਈ ਡ੍ਰਿੱਪ ਸਿੰਚਾਈ ਨਾਲ ਕਿੰਨਾ ਮੁਨਾਫਾ ਵਧੇਗਾ?"
                </div>
                <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 text-[#065f46] leading-relaxed">
                  <strong>🤖 HarvestIQ AI:</strong><br />
                  "ਤੁਹਾਡੇ ਪਟਿਆਲਾ ਫਾਰਮ ਲਈ, ਡ੍ਰਿੱਪ ਸਿੰਚਾਈ ਨਾਲ <strong>₹24,589 ਦਾ ਵਾਧੂ ਸ਼ੁੱਧ ਮੁਨਾਫਾ</strong> ਹੋਵੇਗਾ ਅਤੇ 22% ਪਾਣੀ ਦੀ ਬਚਤ ਹੋਵੇਗੀ। ਨਾਈਟ੍ਰੋਜਨ ਦੀ ਕੁਸ਼ਲਤਾ 90% ਰਹੇਗੀ।"
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <h4 className="font-black text-base text-[#0a8053]">12 Indian Languages</h4>
                  <p className="text-xs text-slate-600">Hindi, Punjabi, Telugu, Tamil, Marathi, Bengali, Gujarati, Kannada, Malayalam, Odia, Urdu, English.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <h4 className="font-black text-base text-[#0a8053]">Zero Hallucination Grounding</h4>
                  <p className="text-xs text-slate-600">Injected with real farm profile metrics, crop stage, and Monte Carlo numbers.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
              <span className="font-bold text-slate-800">Try AI Assistant:</span>
              <a href="https://harvest-iq-tan.vercel.app/" target="_blank" rel="noreferrer" className="text-[#0a8053] font-bold underline">Click "Ask HarvestIQ" on Live Website ↗</a>
            </div>
          </div>
        )}

        {currentSlide === 8 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 08 • Innovation Benchmark</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  How FarmFusion <span className="text-[#0a8053]">Outperforms Existing Tools</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">Competitive Benchmark Matrix</span>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-2xs my-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 text-slate-700 uppercase text-xs tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-4">Capability / Feature</th>
                    <th className="p-4">Basic Weather Apps</th>
                    <th className="p-4">Govt Advisory Portals</th>
                    <th className="p-4 text-[#0a8053] font-extrabold bg-emerald-50">FarmFusion (HarvestIQ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Biophysical Yield Modeling</td>
                    <td className="p-4 text-red-500 font-bold">❌ None</td>
                    <td className="p-4 text-amber-600 font-bold">⚠️ Static Guidelines</td>
                    <td className="p-4 text-[#0a8053] font-black bg-emerald-50/50">✅ FAO AquaCrop Physics</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Monte Carlo Downside Risk</td>
                    <td className="p-4 text-red-500 font-bold">❌ None</td>
                    <td className="p-4 text-red-500 font-bold">❌ None</td>
                    <td className="p-4 text-[#0a8053] font-black bg-emerald-50/50">✅ 10k Stochastic Paths</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Interactive What-If Simulator</td>
                    <td className="p-4 text-red-500 font-bold">❌ None</td>
                    <td className="p-4 text-red-500 font-bold">❌ None</td>
                    <td className="p-4 text-[#0a8053] font-black bg-emerald-50/50">✅ Instant Real-time Test</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Contextual Multilingual AI</td>
                    <td className="p-4 text-red-500 font-bold">❌ Generic Chat</td>
                    <td className="p-4 text-amber-600 font-bold">⚠️ Call Center Only</td>
                    <td className="p-4 text-[#0a8053] font-black bg-emerald-50/50">✅ 12 Langs + Farm Memory</td>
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

        {currentSlide === 9 && (
          <div className="w-full h-full flex flex-col justify-between py-1 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 09 • Live Deployment</span>
                <h2 className="font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Production <span className="text-[#0a8053]">Cloud Architecture &amp; Live URLs</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">100% Live &amp; Verified</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-auto">
              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-emerald-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-extrabold">Frontend Host</span>
                <h4 className="font-black text-lg text-slate-900">Vercel Edge</h4>
                <p className="text-xs text-slate-600">Next.js 14 App Router, Tailwind CSS &amp; TypeScript</p>
                <div className="text-xs text-[#0a8053] font-bold">
                  🌐 <a href="https://harvest-iq-tan.vercel.app/" target="_blank" rel="noreferrer" className="underline">harvest-iq-tan.vercel.app</a>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-teal-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-extrabold">Backend Engine</span>
                <h4 className="font-black text-lg text-slate-900">Render Cloud</h4>
                <p className="text-xs text-slate-600">FastAPI, Python 3.11.9, AquaCrop &amp; XGBoost</p>
                <div className="text-xs text-teal-700 font-bold">
                  ⚡ <a href="https://harvestiq-8x2i.onrender.com" target="_blank" rel="noreferrer" className="underline">harvestiq-8x2i.onrender.com</a>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-amber-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-extrabold">Authentication</span>
                <h4 className="font-black text-lg text-slate-900">Firebase OAuth</h4>
                <p className="text-xs text-slate-600">Google One-Tap Sign-In + Email Auth</p>
                <div className="text-xs text-amber-700 font-bold">Project: harvestiq-f9486</div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-t-4 border-t-sky-500 border border-slate-200 shadow-2xs space-y-2">
                <span className="text-xs text-slate-400 uppercase font-extrabold">Database</span>
                <h4 className="font-black text-lg text-slate-900">MongoDB Atlas</h4>
                <p className="text-xs text-slate-600">Profiles, Notifications &amp; Simulation History</p>
                <div className="text-xs text-sky-700 font-bold">Status: Connected</div>
              </div>
            </div>

            <div className="bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-300 flex items-center justify-between text-xs sm:text-sm">
              <span className="font-mono text-[#065f46]">🔗 GitHub: <a href="https://github.com/Nikhilsai-9/HarvestIQ" target="_blank" rel="noreferrer" className="underline font-bold">github.com/Nikhilsai-9/HarvestIQ</a></span>
              <span className="font-bold text-[#0a8053]">🚀 Live Production Demo Ready</span>
            </div>
          </div>
        )}

        {currentSlide === 10 && (
          <div className="w-full h-full flex flex-col justify-between py-1 text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between border-b border-slate-200/90 pb-2 text-left">
              <div>
                <span className="text-xs font-bold text-[#0a8053] tracking-widest uppercase">Slide 10 • Conclusion</span>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  Thank You &amp; <span className="text-[#0a8053]">Questions</span>
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-400">Team 45 • KARE</span>
            </div>

            <div className="my-auto space-y-4">
              <div className="flex items-center justify-center gap-6">
                <img src="/kare-logo.png" alt="KARE" className="h-12 w-auto object-contain" />
                <img src="/farmfusion-logo.png" alt="FarmFusion" className="h-12 w-auto object-contain border border-slate-200 rounded-xl px-3 py-1 bg-white shadow-xs" />
                <img src="/kare-code-logo.png" alt="KARE Code" className="h-12 w-auto object-contain rounded-full" />
              </div>

              <p className="text-lg font-black text-slate-800 max-w-3xl mx-auto">
                FarmFusion bridges the gap between complex agronomic physics and actionable smallholder prosperity.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto text-left">
                <div className="bg-white p-4 rounded-2xl border-l-4 border-l-[#0a8053] border border-slate-200 shadow-2xs">
                  <span className="text-xs font-extrabold text-[#0a8053] uppercase">Roadmap Phase 1</span>
                  <h4 className="font-black text-slate-900 text-sm mt-1">Location Auto Tracking</h4>
                  <p className="text-xs text-slate-600 mt-1">GPS-based auto-detection &amp; Pan-India reverse geocoding with 80-year climate normal sync.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border-l-4 border-l-teal-600 border border-slate-200 shadow-2xs">
                  <span className="text-xs font-extrabold text-teal-700 uppercase">Roadmap Phase 2</span>
                  <h4 className="font-black text-slate-900 text-sm mt-1">Multilingual AI Chatbot</h4>
                  <p className="text-xs text-slate-600 mt-1">12 Indian languages voice/text support grounded in live farm metrics &amp; Monte Carlo data.</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-2xs">
                  <span className="text-xs font-extrabold text-amber-700 uppercase">Roadmap Phase 3</span>
                  <h4 className="font-black text-slate-900 text-sm mt-1">AI Calling Agent &amp; WhatsApp Chat</h4>
                  <p className="text-xs text-slate-600 mt-1">Automated voice calling assistant &amp; interactive WhatsApp chatbot for instant field advisory.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold text-slate-800">Team 45: Nikhil Sai, Navadeep, Kowshik, Balaji • Kalasalingam University</span>
              <a href="https://harvest-iq-tan.vercel.app/" target="_blank" rel="noreferrer" className="text-[#0a8053] font-bold underline">https://harvest-iq-tan.vercel.app/</a>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <footer className="z-50 px-8 py-2.5 flex items-center justify-between border-t border-slate-200/80 bg-white/95 backdrop-blur-md shadow-2xs">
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
