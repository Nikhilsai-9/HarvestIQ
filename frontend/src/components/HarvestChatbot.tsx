"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Mic, MicOff, Volume2, Send, Bot, Sparkles, User } from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

export default function HarvestChatbot({ crop = "wheat", location = "Patiala, Punjab" }: { crop?: string; location?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "hi" | "pa" | "te" | "mr">("en");
  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: "🌾 Namaste! I am your HarvestIQ AI Agronomic Advisor. Ask me anything about crop yield simulations, MSP baselines, weather forecasts, or fertilizer strategies.",
      timestamp: "Just now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Speech Recognition Setup (Web Speech API)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recog = new SpeechRecognition();
        recog.continuous = false;
        recog.interimResults = false;
        
        const langMap: Record<string, string> = {
          en: "en-IN",
          hi: "hi-IN",
          pa: "pa-IN",
          te: "te-IN",
          mr: "mr-IN",
        };
        recog.lang = langMap[language] || "en-IN";

        recog.onresult = (e: any) => {
          const transcript = e.results[0][0].transcript;
          setInputText(transcript);
          setIsRecording(false);
          handleSend(transcript);
        };

        recog.onerror = () => {
          setIsRecording(false);
        };

        recog.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recog;
      }
    }
  }, [language]);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Voice recognition is not supported in this browser. Please type your message.");
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch {
        setIsRecording(false);
      }
    }
  };

  // Text-to-Speech playback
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

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");

    // Backend call with local fallback
    try {
      const resp = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          language,
          crop,
          location,
        }),
      });

      if (resp.ok) {
        const data = await resp.json();
        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMsg]);
        speakText(data.reply);
        return;
      }
    } catch {
      // Fallback
    }

    // Client fallback response
    let reply = "";
    if (language === "hi") {
      reply = `गेहूं और रबी फसलों के लिए ₹2,275 MSP तय है। ड्रिप सिंचाई अपनाने से 22% लाभ बढ़ता है और जोखिम कम होता है।`;
    } else if (language === "pa") {
      reply = `ਕਣਕ ਦੀ ਐਮ.ਐਸ.ਪੀ ₹2,275 ਹੈ। ਤੁਪਕਾ ਸਿੰਚਾਈ (Drip) ਨਾਲ ਪਾਣੀ ਦੀ ਬਚਤ ਅਤੇ ਵੱਧ ਮੁਨਾਫਾ ਮਿਲਦਾ ਹੈ।`;
    } else if (language === "te") {
      reply = `గోధుమ పంటకు కనీస మద్దతు ధర ₹2,275. డ్రిప్ విధానం ద్వారా అధిక లాభం సాధించవచ్చు.`;
    } else if (language === "mr") {
      reply = `गव्हासाठी हमीभाव ₹2,275 आहे. ठिबक सिंचनाने पाण्याची बचत होऊन नफा वाढतो.`;
    } else {
      reply = `For ${crop.toUpperCase()} in ${location}, current MSP is ₹2,275/qt. Adopting Drip Irrigation with precision fertilizer delivers +₹24,589 net profit advantage under climate volatility.`;
    }

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: "bot",
      text: reply,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, botMsg]);
    speakText(reply);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center group"
        aria-label="Open AI Agronomic Chatbot"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute right-14 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow-md">
            🌾 Multilingual Farm Voice Advisor
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[92vw] sm:w-[420px] h-[560px] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm leading-tight flex items-center gap-1.5">
                  HarvestIQ Voice Assistant <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </h3>
                <span className="text-[11px] text-emerald-100 block">AI Agronomist &amp; Decision Advisor</span>
              </div>
            </div>

            {/* Language Selector */}
            <select
              value={language}
              onChange={(e: any) => setLanguage(e.target.value)}
              className="bg-white/20 border border-white/30 text-white text-xs font-semibold rounded-lg px-2.5 py-1 focus:outline-none cursor-pointer"
            >
              <option value="en" className="text-slate-900">English</option>
              <option value="hi" className="text-slate-900">हिन्दी (Hindi)</option>
              <option value="pa" className="text-slate-900">ਪੰਜਾਬੀ (Punjabi)</option>
              <option value="te" className="text-slate-900">తెలుగు (Telugu)</option>
              <option value="mr" className="text-slate-900">मराठी (Marathi)</option>
            </select>
          </div>

          {/* Quick Context Bar */}
          <div className="bg-emerald-50 border-b border-emerald-100 px-4 py-1.5 text-xs text-emerald-800 flex items-center justify-between font-medium">
            <span>📍 {location}</span>
            <span>🌾 Crop: {crop.toUpperCase()}</span>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender === "bot" && (
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm relative group ${
                    m.sender === "user"
                      ? "bg-emerald-600 text-white rounded-tr-none"
                      : "bg-white text-slate-800 border border-slate-200 rounded-tl-none"
                  }`}
                >
                  <p>{m.text}</p>
                  <div className="flex items-center justify-between gap-2 mt-1.5">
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
                        className="text-slate-400 hover:text-emerald-600 transition"
                        title="Read aloud"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {m.sender === "user" && (
                  <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-1.5 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto text-[11px]">
            <button
              onClick={() => handleSend("What is the current Wheat MSP?")}
              className="whitespace-nowrap bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 px-2.5 py-1 rounded-full transition"
            >
              🌾 Wheat MSP
            </button>
            <button
              onClick={() => handleSend("How does Drip Irrigation help under drought?")}
              className="whitespace-nowrap bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 px-2.5 py-1 rounded-full transition"
            >
              💧 Drip vs Flood
            </button>
            <button
              onClick={() => handleSend("Explain downside risk simulation")}
              className="whitespace-nowrap bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 px-2.5 py-1 rounded-full transition"
            >
              📊 Risk Score
            </button>
          </div>

          {/* Input Box */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <button
              onClick={toggleRecording}
              className={`p-2.5 rounded-xl border transition ${
                isRecording
                  ? "bg-red-500 text-white border-red-600 animate-pulse"
                  : "bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border-slate-200"
              }`}
              title={isRecording ? "Stop listening" : "Click to speak"}
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={
                isRecording
                  ? "Listening in selected language..."
                  : "Ask about crops, MSP, or risk..."
              }
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition"
            />

            <button
              onClick={() => handleSend()}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm transition disabled:opacity-50"
              disabled={!inputText.trim()}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
