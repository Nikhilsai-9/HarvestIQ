"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import HarvestIQLogo from "./HarvestIQLogo";
import {
  LayoutDashboard,
  Sprout,
  PlayCircle,
  GitCompare,
  BarChart3,
  TableProperties,
  Bot,
  HelpCircle,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { t } = useLanguage();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { name: t("nav_dashboard", "Dashboard"), href: "/dashboard", icon: LayoutDashboard },
    { name: t("nav_farm", "My Farm"), href: "/farm", icon: Sprout },
    { name: t("nav_simulation", "Simulation"), href: "/simulator", icon: PlayCircle },
    { name: t("nav_scenarios", "Scenarios"), href: "/scenarios", icon: GitCompare },
    { name: t("nav_analytics", "Analytics"), href: "/analytics", icon: BarChart3 },
    { name: t("nav_decision_table", "Decision Table"), href: "/decision-table", icon: TableProperties },
    { name: t("nav_assistant", "AI Assistant"), href: "/assistant", icon: Bot },
  ];

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <>
      {/* Mobile Topbar */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200 px-4 h-16 flex items-center justify-between shadow-xs">
        <HarvestIQLogo size="sm" href="/dashboard" />
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          aria-label="Toggle navigation menu"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Main Persistent Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-slate-200/90 flex flex-col justify-between transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div>
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <HarvestIQLogo size="md" href="/dashboard" />
            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3.5 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-bold shadow-2xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-emerald-600" : "text-slate-400"}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile & Secondary Navigation */}
        <div className="p-3.5 border-t border-slate-100 space-y-1">
          <Link
            href="/help"
            onClick={() => setIsMobileOpen(false)}
            className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
              pathname === "/help"
                ? "bg-emerald-50 text-emerald-800 font-bold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <HelpCircle className="w-4 h-4 text-slate-400" />
            <span>{t("nav_help", "Help & Support")}</span>
          </Link>

          <Link
            href="/settings"
            onClick={() => setIsMobileOpen(false)}
            className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
              pathname === "/settings"
                ? "bg-emerald-50 text-emerald-800 font-bold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <Settings className="w-4 h-4 text-slate-400" />
            <span>{t("nav_settings", "Settings")}</span>
          </Link>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-red-500" />
            <span>{t("nav_logout", "Sign Out")}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
