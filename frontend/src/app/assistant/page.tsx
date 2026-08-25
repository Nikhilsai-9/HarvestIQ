"use client";

import React, { useState, useEffect, useRef } from "react";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import {
  Bot,
  Mic,
  MicOff,
  Volume2,
  Send,
  Sparkles,
  MapPin,
  Sprout,
  ShieldCheck,
  Award,
  ArrowRight,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

export default function AssistantPage() {
  const { user } = useAuth();
  const [language, setLanguage] = useState<"en" | "hi" | "pa" | "te" | "mr">("en");
  const [inputQuery, setInputQuery] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [farmContext, setFarmContext] = useState({
    location: "Patiala, Punjab",
    crop: "Wheat",
    area: "2.0 hectares",
    soil: "Loamy Soil",
    irrigation: "Drip",
    expectedProfit: "₹1,68,904",
  });

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "bot",
      text: "Namaste! I am your HarvestIQ agricultural advisor. Ask me anything about your farm, crop yield simulations, MSP baselines, weather trends, or precision fertilizer strategies.",
      timestamp: "Just now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Load saved farm profile
    const saved = localStorage.getItem("harvestiq_farm_profile");
    if (saved) {
      try {
        const d = JSON.parse(saved);
        setFarmContext((prev) => ({
          ...prev,
          location: d.location || prev.location,
          crop: d.crop ? d.crop.toUpperCase() : prev.crop,
          area: d.area ? `${d.area} hectares` : prev.area,
          soil: d.soil ? d.soil.replace("_", " ").toUpperCase() : prev.soil,
          irrigation: d.irrigation ? d.irrigation.toUpperCase() : prev.irrigation,
        }));
      } catch {}
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      if (typeof window === "undefined") return;
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        alert("Speech recognition is not supported in this browser. Please type your question.");
        return;
      }

      try {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;

        const langMap: Record<string, string> = {
          en: "en-IN",
          hi: "hi-IN",
          pa: "pa-IN",
          te: "te-IN",
          mr: "mr-IN",
        };
        recognitionRef.current.lang = langMap[language] || "en-IN";

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputQuery(transcript);
          setIsRecording(false);
          handleSend(transcript);
        };

        recognitionRef.current.onerror = () => setIsRecording(false);
        recognitionRef.current.onend = () => setIsRecording(false);

        recognitionRef.current.start();
        setIsRecording(true);
      } catch {
        setIsRecording(false);
      }
    }
  };

  const speakText = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const langMap: Record<string, string> = {
        en: "en-IN",
        hi: "hi-IN",
        pa: "pa-IN",
        te: "te-IN",
        mr: "mr-IN",
      };
      utterance.lang = langMap[language] || "en-IN";
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = async (overrideText?: string) => {
    const query = overrideText || inputQuery;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");

    try {
      const resp = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          language,
          crop: farmContext.crop,
          location: farmContext.location,
        }),
      });

      if (resp.ok) {
        const d = await resp.json();
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: d.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMsg]);
        speakText(d.reply);
        return;
      }
    } catch {}

    // Fallback response
    let reply = "";
    if (language === "hi") {
      reply = `गेहूं के लिए ₹2,275 MSP तय है। आपके खेत (${farmContext.location}) पर ड्रिप सिंचाई अपनाने से 22% लाभ बढ़ता है और जोखिम कम होता है।`;
    } else if (language === "pa") {
      reply = `ਕਣਕ ਦੀ MSP ₹2,275 ਹੈ। ਤੁਹਾਡੇ ਖੇਤ (${farmContext.location}) ਵਿੱਚ ਤੁਪਕਾ ਸਿੰਚਾਈ (Drip) ਨਾਲ ਪਾਣੀ ਦੀ ਬਚਤ ਅਤੇ ₹24,589 ਵੱਧ ਮੁਨਾਫਾ ਮਿਲੇਗਾ।`;
    } else {
      reply = `For ${farmContext.crop} in ${farmContext.location}, current MSP is ₹2,275/qt. Adopting Drip Irrigation with precision split-nitrogen yields an expected profit of ₹1,68,904 (+₹24,589 advantage).`;
    }

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: "bot",
      text: reply,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, botMsg]);
    speakText(reply);
  };

  return (
    <AppLayout title="Ask HarvestIQ" subtitle="Multilingual AI agronomic advisor for farm intelligence">
      <div className="max-w-5xl space-y-6">
        <div className="flex justify-end items-center">

          {/* Language Selector */}
          <div className="flex items-center gap-2 bg-white border border-slate-200 p-1.5 rounded-xl shadow-xs">
            <span className="text-xs font-semibold text-slate-500 pl-2">Language:</span>
            <select
              value={language}
              onChange={(e: any) => setLanguage(e.target.value)}
              className="text-xs font-bold bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-2.5 py-1 focus:outline-none cursor-pointer"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="ml">മലയാളം (Malayalam)</option>
              <option value="bn">বাংলা (Bengali)</option>
              <option value="gu">ગુજરાતી (Gujarati)</option>
              <option value="or">ଓଡ଼ିଆ (Odia)</option>
              <option value="ur">اردو (Urdu)</option>
            </select>
          </div>
        </div>

        {/* Farm Context Bar */}
        <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 font-bold text-emerald-950">
            <MapPin className="w-4 h-4 text-emerald-700" />
            <span>Farm: {farmContext.location}</span>
          </div>
          <div className="text-emerald-900">
            Crop: <strong>{farmContext.crop}</strong> ({farmContext.area})
          </div>
          <div className="text-emerald-900">
            Current Irrigation: <strong>{farmContext.irrigation}</strong>
          </div>
          <div className="text-emerald-900 font-bold">
            Simulated Profit: <span className="text-emerald-700">{farmContext.expectedProfit}</span>
          </div>
        </div>

        {/* Chat Conversation Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[580px]">
          {/* Messages Container */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender === "bot" && (
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5 border border-emerald-200">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs relative ${
                    m.sender === "user"
                      ? "bg-emerald-600 text-white rounded-tr-none"
                      : "bg-white text-slate-800 border border-slate-200 rounded-tl-none"
                  }`}
                >
                  <p>{m.text}</p>
                  <div className="flex items-center justify-between gap-2 mt-2">
                    <span
                      className={`text-[10px] ${
                        m.sender === "user" ? "text-emerald-200" : "text-slate-400"
                      }`}
                    >
                      {m.timestamp}
                    </span>
                    {m.sender === "bot" && (
                      <button
                        onClick={() => speakText(m.text)}
                        className="text-slate-400 hover:text-emerald-600 transition flex items-center gap-1 text-[11px] font-semibold"
                        title="Read aloud"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto text-xs">
            <button
              onClick={() => handleSend("Should I adopt drip irrigation for my wheat crop?")}
              className="whitespace-nowrap bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 px-3 py-1.5 rounded-full transition font-medium"
            >
              💧 Should I adopt drip irrigation?
            </button>
            <button
              onClick={() => handleSend("Why is Scenario B better than Scenario A?")}
              className="whitespace-nowrap bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 px-3 py-1.5 rounded-full transition font-medium"
            >
              🏆 Why is Scenario B better?
            </button>
            <button
              onClick={() => handleSend("What happens if rainfall decreases by 20%?")}
              className="whitespace-nowrap bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 px-3 py-1.5 rounded-full transition font-medium"
            >
              🌧️ What if rainfall drops 20%?
            </button>
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-white border-t border-slate-200 flex items-center gap-2.5">
            <button
              onClick={toggleRecording}
              className={`p-3 rounded-xl border transition ${
                isRecording
                  ? "bg-red-500 text-white border-red-600 animate-pulse"
                  : "bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border-slate-200"
              }`}
              title={isRecording ? "Stop listening" : "Click to speak"}
            >
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={
                isRecording
                  ? "Listening in selected language..."
                  : "Ask about your farm, MSP, weather, or strategy..."
              }
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition"
            />

            <button
              onClick={() => handleSend()}
              disabled={!inputQuery.trim()}
              className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs transition disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
