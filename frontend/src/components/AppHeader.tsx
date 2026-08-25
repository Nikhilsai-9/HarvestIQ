"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  Bell,
  User,
  Settings,
  LogOut,
  CheckCheck,
  ChevronDown,
  Sparkles,
  CloudRain,
  Sprout,
  CheckCircle2,
} from "lucide-react";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "simulation_complete" | "weather_alert" | "farm_reminder" | "recommendation" | "farm_updated";
  read: boolean;
  createdAt: string;
  link?: string;
}

export default function AppHeader({ title, subtitle }: { title?: string; subtitle?: string }) {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: "notif-init",
      title: "Recommendation Available",
      message: "Drip irrigation + precision nitrogen is ready for your farm.",
      type: "recommendation",
      read: false,
      createdAt: new Date().toISOString(),
    },
  ]);
  const [unreadCount, setUnreadCount] = useState(1);
  const [loadingNotifs, setLoadingNotifs] = useState(false);

  const userId = user?.uid || "default-user";

  // Fetch real database notifications
  const loadNotifications = async () => {
    try {
      setLoadingNotifs(true);
      const res = await fetch(`http://localhost:8000/api/notifications?userId=${encodeURIComponent(userId)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.notifications && data.notifications.length > 0) {
          setNotifications(data.notifications);
          setUnreadCount(data.unreadCount || 0);
        }
      }
    } catch (e) {
      console.warn("[Notifications] API fetch skipped:", e);
    } finally {
      setLoadingNotifs(false);
    }
  };

  useEffect(() => {
    loadNotifications();
    const interval = setInterval(loadNotifications, 15000);
    return () => clearInterval(interval);
  }, [userId]);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllAsRead = async () => {
    try {
      await fetch("http://localhost:8000/api/notifications/read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, markAll: true }),
      });
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (e) {
      console.warn("[Notifications] Mark all read failed:", e);
    }
  };

  const markSingleAsRead = async (id: string) => {
    try {
      await fetch("http://localhost:8000/api/notifications/read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, notificationId: id }),
      });
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (e) {
      console.warn("[Notifications] Mark single read failed:", e);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/auth");
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "simulation_complete":
        return <Sparkles className="w-4 h-4 text-emerald-600" />;
      case "weather_alert":
        return <CloudRain className="w-4 h-4 text-sky-600" />;
      case "farm_updated":
        return <Sprout className="w-4 h-4 text-amber-600" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
    }
  };

  const formatTime = (isoString?: string) => {
    if (!isoString) return "Recent";
    try {
      const date = new Date(isoString);
      const diffMin = Math.floor((Date.now() - date.getTime()) / 60000);
      if (diffMin < 1) return "Just now";
      if (diffMin < 60) return `${diffMin}m ago`;
      const diffHours = Math.floor(diffMin / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      return `${Math.floor(diffHours / 24)}d ago`;
    } catch {
      return "Recent";
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
      {/* Left: Page Title */}
      <div>
        <h1 className="font-bold text-lg sm:text-xl text-slate-900 tracking-tight">
          {title || "Dashboard"}
        </h1>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>

      {/* Right Controls: Notification Bell & Profile Dropdown */}
      <div className="flex items-center gap-4">
        {/* 1. Database Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => {
              setNotificationsOpen(!notificationsOpen);
              if (!notificationsOpen) loadNotifications();
            }}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition relative cursor-pointer"
            aria-label="Open notifications"
          >
            <Bell className="w-5 h-5 text-slate-700" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#0a8053] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
              <div className="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-xs text-slate-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {unreadCount} unread
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Mark all read</span>
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => markSingleAsRead(notif.id)}
                    className={`p-3.5 flex items-start gap-3 transition cursor-pointer hover:bg-slate-50 ${
                      !notif.read ? "bg-emerald-50/30" : "bg-white"
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      {getNotificationIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-bold text-slate-900 truncate">
                          {notif.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">
                          {formatTime(notif.createdAt)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2 mt-0.5">
                        {notif.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2. User Profile (Avatar + Name + Chevron) */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2.5 hover:opacity-85 transition cursor-pointer py-1 px-1.5 rounded-xl hover:bg-slate-50"
            aria-label="User profile menu"
          >
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user?.name || "Farmer"}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500/30 flex-shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#0a8053] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                {user?.name ? user.name.charAt(0).toUpperCase() : "N"}
              </div>
            )}
            <span className="text-sm font-semibold text-slate-800 hidden sm:inline">
              {user?.name || "Nikhil Sai"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Profile Dropdown Menu */}
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-2 space-y-1 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-2 border-b border-slate-100 mb-1 flex items-center gap-2.5">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user?.name || "Farmer"}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-emerald-500/50 flex-shrink-0"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-[#0a8053] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {user?.name ? user.name.charAt(0).toUpperCase() : "N"}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-900 truncate">{user?.name || "Nikhil Sai"}</p>
                  <p className="text-[11px] text-slate-500 truncate">{user?.email || "nikhil@harvestiq.ai"}</p>
                </div>
              </div>

              <Link
                href="/profile"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                <User className="w-4 h-4 text-slate-400" />
                <span>Farmer Profile</span>
              </Link>

              <Link
                href="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                <Settings className="w-4 h-4 text-slate-400" />
                <span>Settings</span>
              </Link>

              <div className="border-t border-slate-100 pt-1 mt-1">
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-red-500" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
