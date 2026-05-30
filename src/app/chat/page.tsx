"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SendHorizonal, User, Volume2, BookOpen } from "lucide-react";
import type { ChatMessage } from "@/types";
import { getAIResponse } from "@/lib/chat-engine";

function formatChatContent(content: string): ReactNode {
  return content.split(/\r?\n/).flatMap((line, idx) => {
    const t = line.trim();
    if (!t) return <div key={idx} className="h-2" />;

    const renderInline = (text: string) =>
      text.split(/(\*\*.*?\*\*)/g).map((seg, i) =>
        /^\*\*.*\*\*$/.test(seg)
          ? <strong key={i} className="text-white font-semibold">{seg.slice(2, -2)}</strong>
          : seg
      );

    if (/^##\s+/.test(t))
      return <h3 key={idx} className="text-[15px] font-semibold text-white mt-3 mb-1.5">{t.replace(/^##\s+/, "")}</h3>;

    const contentNode = renderInline(t.replace(/^-\s+/, ""));
    return <p key={idx} className="text-sm leading-relaxed text-surface-50/85">{/^-\s+/.test(t) ? <><span className="text-primary-400 mr-1.5">•</span>{contentNode}</> : contentNode}</p>;
  });
}

const SUGGESTIONS = [
  "What is the fine for drunk driving in Bihar?",
  "Penalty for not wearing helmet?",
  "Speed limits on Indian highways",
  "How to get a driving license?",
  "Driving without insurance penalty?",
];

let msgId = 0;
function uid() {
  msgId++;
  return `m${msgId}-${Math.random().toString(36).slice(2, 6)}`;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "## Welcome to DriveLegal AI\n\nI'm your AI Legal Advisor for Indian traffic laws. Ask me anything about penalties, procedures, or state-specific rules.\n\n**Try asking:**\n• *\"What's the fine for drunk driving in Bihar?\"*\n• *\"How to dispute a challan?\"*",
      citations: [],
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const send = async (text?: string) => {
    const q = (text || input).trim();
    if (!q) return;

    const history = messages
      .filter((m) => m.id !== "welcome")
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    const userMsg: ChatMessage = { id: uid(), role: "user", content: q, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await getAIResponse(q, history);
      setMessages((prev) => [...prev, {
        id: uid(),
        role: "assistant",
        content: res.answer,
        citations: res.citations,
        timestamp: new Date().toISOString(),
      }]);
    } catch {
      setMessages((prev) => [...prev, {
        id: uid(), role: "assistant",
        content: "I couldn't process that. Please rephrase your question.",
        citations: [], timestamp: new Date().toISOString(),
      }]);
    }
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-5rem)] md:h-[calc(100dvh-5rem)] max-w-2xl mx-auto px-1">
      {/* Header */}
      <div className="shrink-0 flex items-center gap-2.5 pb-3 pt-1">
        <div className="w-2 h-2 rounded-full bg-primary-500 shadow-[0_0_8px_oklch(0.55_0.22_250/0.5)]" />
        <h1 className="font-display text-base font-semibold tracking-tight">DriveLegal AI</h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pb-2">
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className={`flex items-start gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              {/* Avatar */}
              <div
                className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold mt-0.5 ${
                  msg.role === "assistant"
                    ? "bg-primary-500/10 text-primary-400 border border-primary-500/15"
                    : "bg-surface-50/10 text-surface-50/60 border border-white/5"
                }`}
              >
                {msg.role === "assistant" ? <BookOpen className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              </div>

              {/* Bubble */}
              <div className={`max-w-[82%] ${msg.role === "user" ? "" : ""}`}>
                <div
                  className={`rounded-2xl px-4 py-2.5 ${
                    msg.role === "user"
                      ? "bg-primary-500/15 border border-primary-500/10"
                      : "bg-white/[0.03] border border-white/[0.06]"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <div className="prose-invert">
                      <div className="text-sm leading-relaxed text-surface-50/85">
                        {formatChatContent(msg.content)}
                      </div>
                      {msg.content.length > 80 && (
                        <button
                          onClick={() => {
                            if ("speechSynthesis" in window) {
                              window.speechSynthesis.cancel();
                              const clean = msg.content.replace(/[#*_`|]/g, "").replace(/\n+/g, ". ").slice(0, 500);
                              const u = new SpeechSynthesisUtterance(clean);
                              u.lang = "en-IN";
                              u.rate = 0.9;
                              window.speechSynthesis.speak(u);
                            }
                          }}
                          className="mt-2 text-[11px] text-surface-50/25 hover:text-surface-50/50 transition-colors flex items-center gap-1"
                        >
                          <Volume2 className="w-3 h-3" /> Read aloud
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-surface-50/90">{msg.content}</p>
                  )}
                </div>

                {/* Citations */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1.5 ml-1">
                    {msg.citations.map((c, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-primary-500/6 text-primary-400/70 border border-primary-500/10 font-mono"
                      >
                        {c.section}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="flex items-start gap-2.5"
            >
              <div className="w-7 h-7 rounded-full bg-primary-500/10 border border-primary-500/15 flex items-center justify-center shrink-0 mt-0.5">
                <BookOpen className="w-3.5 h-3.5 text-primary-400" />
              </div>
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl px-4 py-3">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="shrink-0 mb-3"
        >
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="text-[11px] px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-surface-50/50 hover:text-surface-50/80 hover:bg-white/[0.06] transition-all duration-150"
              >
                {q}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Input */}
      <div className="shrink-0 pb-3">
        <div className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] rounded-xl px-3 py-1.5 transition-all duration-200 focus-within:border-primary-500/30 focus-within:bg-white/[0.05]">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
            placeholder="Ask about Indian traffic laws..."
            className="flex-1 bg-transparent text-sm text-surface-50 outline-none placeholder:text-surface-50/20 py-1.5"
          />
          <AnimatePresence mode="wait">
            {input.trim() && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.12 }}
                onClick={() => send()}
                className="shrink-0 w-8 h-8 rounded-lg bg-primary-500 hover:bg-primary-400 flex items-center justify-center transition-colors"
              >
                <SendHorizonal className="w-4 h-4 text-white" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        <p className="text-center text-[10px] text-surface-50/15 mt-2 tracking-wide">
          Motor Vehicles Act, 1988 (Amended 2019)
        </p>
      </div>
    </div>
  );
}
