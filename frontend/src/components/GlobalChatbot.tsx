"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  Bot,
  X,
  Minus,
  Send,
  Sparkles,
  ChevronDown,
  Sprout,
  CornerDownLeft,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export default function GlobalChatbot() {
  const { user } = useAuth();
  const { language, setLanguage, languages, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputMsg, setInputMsg] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-welcome",
      sender: "bot",
      text: t("chat_welcome_msg", "Hello! I'm HarvestIQ AI. I can help you understand your farm, compare strategies, check crop-related information, and plan your next decision."),
      timestamp: "Now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, isOpen, isMinimized]);

  // Load saved farm profile for context
  const getFarmContext = () => {
    try {
      const locSaved = localStorage.getItem("harvestiq_farm_location");
      let loc = "Patiala, Punjab";
      if (locSaved) {
        const l = JSON.parse(locSaved);
        if (l.location) loc = l.location;
      }

      const saved = localStorage.getItem("harvestiq_farm_profile");
      if (saved) {
        const d = JSON.parse(saved);
        return {
          location: d.location || loc,
          crop: d.crop || "wheat",
        };
      }
      return { location: loc, crop: "wheat" };
    } catch {}
    return {
      location: "Patiala, Punjab",
      crop: "wheat",
    };
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = inputMsg.trim();
    if (!query || isThinking) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsgObj: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMsgObj]);
    setInputMsg("");
    setIsThinking(true);

    const farmContext = getFarmContext();

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          language: language,
          location: farmContext.location,
          crop: farmContext.crop,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const botReply: ChatMessage = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: data.reply || "I analyzed your query based on current agronomic models.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botReply]);
      } else {
        throw new Error("Chat request failed");
      }
    } catch (err) {
      const fallbackReply: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "Sorry, I couldn't process that right now. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="flex items-center gap-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-full shadow-xl hover:shadow-2xl transition duration-200 cursor-pointer border border-emerald-500/40"
          aria-label="Ask HarvestIQ AI"
        >
          <Bot className="w-4 h-4 text-emerald-200" />
          <span className="hidden sm:inline">{t("chat_btn_text", "Ask HarvestIQ")}</span>
        </button>
      )}

      {/* Floating Chat Panel */}
      {isOpen && (
        <div
          className={`w-[360px] sm:w-[410px] bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-200 ${
            isMinimized ? "h-14" : "h-[540px] max-h-[85vh]"
          }`}
        >
          {/* Header */}
          <div className="bg-emerald-900 text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center border border-emerald-700">
                <Bot className="w-4 h-4 text-emerald-300" />
              </div>
              <div>
                <h3 className="font-bold text-xs sm:text-sm leading-tight">
                  {t("chat_header_title", "HarvestIQ AI")}
                </h3>
                <p className="text-[11px] text-emerald-200/80 leading-tight">
                  {t("chat_header_subtitle", "Your agricultural decision assistant")}
                </p>
              </div>
            </div>

            {/* Header Controls: Language Selector, Minimize, Close */}
            <div className="flex items-center gap-1.5">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-emerald-950/80 text-emerald-200 text-[11px] font-semibold rounded-lg px-2 py-1 border border-emerald-700/60 focus:outline-none cursor-pointer"
                title="Select language"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName}
                  </option>
                ))}
              </select>

              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 rounded-lg text-emerald-300 hover:text-white hover:bg-emerald-800 transition cursor-pointer"
                aria-label="Minimize"
              >
                <Minus className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-emerald-300 hover:text-white hover:bg-emerald-800 transition cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body & Messages */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/60 text-xs">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed shadow-2xs ${
                        m.sender === "user"
                          ? "bg-emerald-700 text-white rounded-br-none"
                          : "bg-white border border-slate-200/90 text-slate-800 rounded-bl-none"
                      }`}
                    >
                      <p className="whitespace-pre-line">{m.text}</p>
                      <span
                        className={`text-[10px] mt-1 block text-right ${
                          m.sender === "user" ? "text-emerald-200" : "text-slate-400"
                        }`}
                      >
                        {m.timestamp}
                      </span>
                    </div>
                  </div>
                ))}

                {isThinking && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-200 text-slate-600 rounded-2xl rounded-bl-none px-3.5 py-2.5 text-xs flex items-center gap-2 shadow-2xs">
                      <span className="w-2 h-2 bg-emerald-600 rounded-full animate-ping" />
                      <span>{t("chat_thinking", "Thinking...")}</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Footer */}
              <form
                onSubmit={handleSend}
                className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 flex-shrink-0"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  placeholder={t("chat_input_placeholder", "Ask about crops, yield, irrigation...")}
                  className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 transition shadow-xs"
                />
                <button
                  type="submit"
                  disabled={!inputMsg.trim() || isThinking}
                  className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white p-2.5 rounded-xl shadow-xs transition cursor-pointer flex-shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}
