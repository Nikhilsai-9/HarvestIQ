"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import HarvestIQLogo from "@/components/HarvestIQLogo";
import LocationModal from "@/components/LocationModal";
import {
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Globe,
} from "lucide-react";

export default function AuthPage() {
  const { user, loading, signInWithGoogle, signInWithEmail, signUpWithEmail, sendPasswordReset } = useAuth();
  const { language, setLanguage, languages, t } = useLanguage();
  const router = useRouter();

  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  useEffect(() => {
    if (user && !loading) {
      // Check if farm location is already set
      const savedLoc = localStorage.getItem("harvestiq_farm_location");
      if (!savedLoc) {
        setShowLocationModal(true);
      } else {
        router.push("/dashboard");
      }
    }
  }, [user, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (mode === "signup") {
      if (!name.trim()) {
        setErrorMsg("Please enter your full name.");
        return;
      }
      if (!email.trim() || !email.includes("@")) {
        setErrorMsg("Please enter a valid email address.");
        return;
      }
      if (password.length < 6) {
        setErrorMsg("Password must be at least 6 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("Passwords do not match.");
        return;
      }

      setIsSubmitting(true);
      try {
        await signUpWithEmail(name, email, password);
        const savedLoc = localStorage.getItem("harvestiq_farm_location");
        if (!savedLoc) {
          setShowLocationModal(true);
        } else {
          router.push("/dashboard");
        }
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to create account.");
      } finally {
        setIsSubmitting(false);
      }
    } else if (mode === "signin") {
      if (!email.trim()) {
        setErrorMsg("Please enter your email.");
        return;
      }
      if (!password) {
        setErrorMsg("Please enter your password.");
        return;
      }

      setIsSubmitting(true);
      try {
        await signInWithEmail(email, password);
        const savedLoc = localStorage.getItem("harvestiq_farm_location");
        if (!savedLoc) {
          setShowLocationModal(true);
        } else {
          router.push("/dashboard");
        }
      } catch (err: any) {
        setErrorMsg(err.message || "Incorrect email or password.");
      } finally {
        setIsSubmitting(false);
      }
    } else if (mode === "forgot") {
      if (!email.trim()) {
        setErrorMsg("Please enter your email to receive recovery instructions.");
        return;
      }
      setIsSubmitting(true);
      try {
        await sendPasswordReset(email);
        setSuccessMsg("Password reset instructions have been sent to your email.");
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to send reset email.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    try {
      await signInWithGoogle();
      const savedLoc = localStorage.getItem("harvestiq_farm_location");
      if (!savedLoc) {
        setShowLocationModal(true);
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to sign in with Google.");
    }
  };

  const handleLocationCompleted = () => {
    setShowLocationModal(false);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 font-sans">
      {/* Location Modal if new user or missing location */}
      <LocationModal
        isOpen={showLocationModal}
        onClose={() => handleLocationCompleted()}
        onLocationSet={() => handleLocationCompleted()}
        isMandatory={false}
      />

      {/* LEFT 48%: Agricultural Visual & Brand Identity */}
      <div className="hidden lg:flex lg:w-[48%] relative bg-[#0b2416] p-12 flex-col justify-between overflow-hidden">
        {/* Background Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06170d] via-[#0b2416]/80 to-transparent" />

        {/* Top Brand Logo */}
        <div className="relative z-20">
          <HarvestIQLogo size="lg" href="/" />
        </div>

        {/* Value Proposition Content */}
        <div className="relative z-20 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
            <Sprout className="w-3.5 h-3.5 text-emerald-400" />
            <span>Decision Intelligence for Indian Agriculture</span>
          </div>

          <h2 className="font-extrabold text-4xl text-white tracking-tight leading-tight">
            Smarter decisions.<br />Stronger farms.
          </h2>

          <p className="text-emerald-100/90 text-sm leading-relaxed">
            HarvestIQ helps farmers understand risk, compare candidate strategies, optimize water and fertilizer, and plan each season with confidence across all 36 Indian States and Union Territories.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-emerald-800/60 text-xs">
            <div className="flex items-center gap-2 text-emerald-200 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Biophysical Yield Physics</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-200 font-medium">
              <TrendingUp className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Downside Risk Protection</span>
            </div>
          </div>
        </div>

        {/* Bottom Footer Note */}
        <div className="relative z-20 text-[11px] text-emerald-300/70">
          © 2026 HarvestIQ Platform. All rights reserved.
        </div>
      </div>

      {/* RIGHT 52%: Authentication Interface */}
      <div className="flex-1 flex flex-col justify-center py-12 px-6 sm:px-12 lg:px-16 xl:px-24">
        <div className="w-full max-w-md mx-auto space-y-6">
          {/* Top Bar with Logo & Language Selector */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <HarvestIQLogo size="md" href="/" />

            {/* Language Selector */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 shadow-2xs">
              <Globe className="w-3.5 h-3.5 text-emerald-700" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-transparent text-slate-800 text-xs font-bold focus:outline-none cursor-pointer"
                aria-label="Select Language"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.name})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Header */}
          <div>
            <h1 className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
              {mode === "signin" && t("auth_welcome_back", "Welcome to HarvestIQ")}
              {mode === "signup" && t("auth_signup_title", "Create Farmer Account")}
              {mode === "forgot" && t("auth_forgot_title", "Reset Password")}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
              {mode === "signin" && t("auth_subtitle", "Sign in to continue to your farm intelligence dashboard.")}
              {mode === "signup" && t("auth_signup_subtitle", "Start building smarter, resilient farming decisions.")}
              {mode === "forgot" && t("auth_forgot_subtitle", "Enter your email to receive recovery instructions.")}
            </p>
          </div>

          {/* Feedback Alerts */}
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs flex items-center gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs flex items-center gap-2.5 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Primary Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t("auth_name_label", "Full Name")}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Gurpreet Singh / Ramesh Kumar"
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 transition shadow-2xs"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t("auth_email_label", "Email Address")}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 transition shadow-2xs"
              />
            </div>

            {mode !== "forgot" && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    {t("auth_pass_label", "Password")}
                  </label>
                  {mode === "signin" && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode("forgot");
                        setErrorMsg(null);
                        setSuccessMsg(null);
                      }}
                      className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold"
                    >
                      {t("auth_forgot_link", "Forgot Password?")}
                    </button>
                  )}
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 transition shadow-2xs"
                />
              </div>
            )}

            {mode === "signup" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t("auth_confirm_pass", "Confirm Password")}
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 transition shadow-2xs"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-xs transition duration-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>
                {isSubmitting
                  ? t("common_loading", "Processing...")
                  : mode === "signin"
                  ? t("auth_signin_btn", "Sign In")
                  : mode === "signup"
                  ? t("auth_signup_btn", "Create Account")
                  : t("auth_reset_btn", "Send Reset Link")}
              </span>
              {!isSubmitting && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {/* Social Sign-In Divider */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-50 px-3 text-slate-500 font-semibold">
                {t("auth_or_divider", "Or continue with")}
              </span>
            </div>
          </div>

          {/* Google Sign In Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-semibold text-sm py-2.5 px-4 rounded-xl shadow-2xs transition flex items-center justify-center gap-3 cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{t("auth_google_btn", "Continue with Google")}</span>
          </button>

          {/* Toggle Modes */}
          <div className="text-center text-xs text-slate-600 space-y-2 pt-2">
            {mode === "signin" && (
              <p>
                {t("auth_no_account", "Don't have an account?")}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className="text-emerald-700 font-bold hover:underline"
                >
                  {t("auth_signup_btn", "Create Account")}
                </button>
              </p>
            )}

            {mode === "signup" && (
              <p>
                {t("auth_have_account", "Already have an account?")}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className="text-emerald-700 font-bold hover:underline"
                >
                  {t("auth_signin_btn", "Sign In")}
                </button>
              </p>
            )}

            {mode === "forgot" && (
              <p>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className="text-emerald-700 font-bold hover:underline"
                >
                  {t("auth_back_to_signin", "Back to Sign In")}
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
