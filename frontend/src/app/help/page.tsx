"use client";

import React, { useState } from "react";
import AppLayout from "@/components/AppLayout";
import {
  PhoneCall,
  MessageCircle,
  HelpCircle,
  Mail,
  Send,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building2,
  Clock,
} from "lucide-react";

export default function HelpPage() {
  const [formData, setFormData] = useState({ name: "", phone: "", state: "Punjab", query: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", state: "Punjab", query: "" });
    }, 4000);
  };

  const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_PHONE || "1800-180-1551";
  const supportWhatsapp = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || "919876543210";

  return (
    <AppLayout title="Help &amp; Contact" subtitle="Connect directly with agricultural extension officers and technical support">
      <div className="max-w-4xl space-y-6">

        {submitted && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-xl flex items-center gap-3 text-sm font-semibold animate-in fade-in duration-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>Your query has been submitted! An agronomist will review your farm scenario and respond shortly.</span>
          </div>
        )}

        {/* Quick Contact Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {/* Kisan Call Center Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900">Kisan Call Center (Toll-Free)</h3>
              <p className="text-xs text-slate-500 mt-1">
                National agricultural advisory helpline in 22 local languages.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href={`tel:${supportPhone.replace(/[^0-9]/g, "")}`}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call {supportPhone}</span>
              </a>
              <span className="text-[10px] text-slate-400 block text-center mt-1.5 flex items-center justify-center gap-1">
                <Clock className="w-3 h-3" /> 6:00 AM – 10:00 PM Daily
              </span>
            </div>
          </div>

          {/* WhatsApp Agronomist */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-green-100 text-green-800 flex items-center justify-center mb-3">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900">WhatsApp Expert Advisory</h3>
              <p className="text-xs text-slate-500 mt-1">
                Share crop photos and get instant decision guidance on WhatsApp.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href={`https://wa.me/${supportWhatsapp}?text=Namaste%20HarvestIQ,%20I%20need%20advice%20on%20my%20crop%20simulation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
              <span className="text-[10px] text-slate-400 block text-center mt-1.5">
                Official HarvestIQ Agronomist Desk
              </span>
            </div>
          </div>

          {/* Agricultural University Directory */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center mb-3">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-900">ICAR &amp; KVK Centers</h3>
              <p className="text-xs text-slate-500 mt-1">
                Directory of Krishi Vigyan Kendras (KVKs) and State Universities.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href="https://kvk.icar.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5"
              >
                <span>Find Nearest KVK</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              </a>
              <span className="text-[10px] text-slate-400 block text-center mt-1.5">
                ICAR Government Portal
              </span>
            </div>
          </div>
        </div>

        {/* Contact Advisory Form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-100">
            <Mail className="w-5 h-5 text-emerald-600" />
            <div>
              <h2 className="font-display font-bold text-base text-slate-900">Request Custom Agronomic Review</h2>
              <span className="text-xs text-slate-500">Ask our scientific advisory board to review your What-If simulation parameters.</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Gurpreet Singh"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Phone / WhatsApp Number</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">State</label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Describe Your Farming Question or Simulation Query</label>
              <textarea
                rows={4}
                required
                value={formData.query}
                onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                placeholder="e.g. I am testing a shift from flood irrigation to drip irrigation for 2.0 ha wheat in Patiala. Fertilizer cost is +20%. Is split-nitrogen application feasible?"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              ></textarea>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-xs transition flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Inquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
