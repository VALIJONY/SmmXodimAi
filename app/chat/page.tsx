"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Bot, Loader2, Sparkles, Trash2, Plus, MessageSquare, Clock, MoreVertical } from "lucide-react";
import DashboardBase from "../components/DashboardBase";

// Xabar va Suhbat tiplari (TypeScript)
interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: Date;
}

interface ChatSession {
  id: string;
  title: string;
  date: string;
}

export default function AIChatPage() {
  // Eski suhbatlar ro'yxati (Backend ulanganda API'dan keladi)
  const [sessions, setSessions] = useState<ChatSession[]>([
    { id: "1", title: "Instagram Reels g'oyalar", date: "Bugun" },
    { id: "2", title: "Aksiya uchun e'lon matni", date: "Kecha" },
    { id: "3", title: "TikTok skripti", date: "12 Iyun" },
  ]);

  const [activeSession, setActiveSession] = useState("1");
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: "m1", 
      role: "ai", 
      content: "Salom! Men SMM AI yordamchingizman. Bugun ijtimoiy tarmoqlaringiz uchun qanday post, idea yoki ssenariy yaratamiz?", 
      timestamp: new Date(new Date().getTime() - 1000 * 60 * 5) // 5 daqiqa oldin
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Vaqtni chiroyli ko'rsatish (Telegram uslubida 14:05)
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("uz-UZ", { hour: '2-digit', minute: '2-digit' });
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    
    // Foydalanuvchi xabarini ekranga qo'shish
    setMessages(prev => [...prev, { 
      id: Date.now().toString(), 
      role: "user", 
      content: userMsg, 
      timestamp: new Date() 
    }]);
    
    setIsLoading(true);

    try {
      // TODO: API so'rov yuborish. Bu yerda oldingi xabarlar ham jo'natilishi kerak (Context)
      /* 
        const contextMessages = messages.map(m => ({ role: m.role, content: m.content }));
        contextMessages.push({ role: "user", content: userMsg });
        
        await fetch('/api/chat', { body: JSON.stringify({ messages: contextMessages }) }) 
      */

      // AI javobini imitatsiya qilish
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: (Date.now() + 1).toString(),
          role: "ai", 
          content: `Men avvalgi gaplarimizni ham eslab qoldim!\nSizning yangi so'rovingiz: "${userMsg}".\n\n1. Ovozli matn tayyorlash.\n2. Videoga to'g'ri hashtaglar tanlash.`,
          timestamp: new Date()
        }]);
        setIsLoading(false);
      }, 1500);

    } catch (error) {
      console.error("Chat xatoligi:", error);
      setIsLoading(false);
    }
  };

  const createNewChat = () => {
    // Yangi bo'sh suhbat ochish
    setActiveSession(Date.now().toString());
    setMessages([{ 
      id: Date.now().toString(), 
      role: "ai", 
      content: "Yangi suhbatni boshladik! Qanday yordam bera olaman?", 
      timestamp: new Date() 
    }]);
  };

  return (
    <DashboardBase title="SMM AI Assistant" subtitle="Sizning shaxsiy kopirayter va g'oyalar generatoringiz">
      <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] flex bg-[#0F0E1C] border border-white/5 rounded-3xl overflow-hidden shadow-2xl relative">
        
        {/* ── CHAP TOMON: SUHBATLAR TARIXI (SIDEBAR) ── */}
        <div className="w-[280px] hidden md:flex flex-col border-r border-white/5 bg-[#09081A]/50 shrink-0">
          <div className="p-4 border-b border-white/5">
            <button onClick={createNewChat} className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white p-3 rounded-xl transition-all text-sm font-semibold">
              <Plus size={16} /> Yangi Suhbat
            </button>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
            <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mb-2 ml-2 mt-2">Oldingi suhbatlar</div>
            {sessions.map(s => (
              <button 
                key={s.id} 
                onClick={() => setActiveSession(s.id)}
                className={`w-full text-left p-3 rounded-xl flex flex-col gap-1 transition-all ${activeSession === s.id ? "bg-[#FF5C1A]/10 border border-[#FF5C1A]/20" : "hover:bg-white/5 border border-transparent"}`}
              >
                <div className="flex items-center justify-between">
                  <div className={`text-sm font-medium truncate pr-2 ${activeSession === s.id ? "text-[#FF5C1A]" : "text-gray-300"}`}>
                    <MessageSquare size={14} className="inline mr-2 opacity-70" />
                    {s.title}
                  </div>
                </div>
                <div className="text-[10px] text-gray-500 font-mono pl-6">{s.date}</div>
              </button>
            ))}
          </div>
        </div>

        {/* ── O'NG TOMON: ASOSIY CHAT OYNASI ── */}
        <div className="flex-1 flex flex-col relative bg-[#0F0E1C]">
          
          {/* Chat Header */}
          <div className="px-6 py-4 border-b border-white/5 bg-[#0F0E1C]/90 backdrop-blur-md flex justify-between items-center z-10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF5C1A] to-orange-500 flex items-center justify-center shadow-lg shadow-[#FF5C1A]/20">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">AI Kopirayter</h2>
                <p className="text-[10px] text-[#2EE89A] flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2EE89A] animate-pulse"></span> Online
                </p>
              </div>
            </div>
            <button className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors">
              <MoreVertical size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 custom-scrollbar scroll-smooth">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                >
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 border ${
                    msg.role === "user" 
                      ? "bg-[#141228] border-white/10 text-gray-400" 
                      : "bg-[#FF5C1A]/10 border-[#FF5C1A]/30 text-[#FF5C1A]"
                  }`}>
                    {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                  </div>

                  {/* Bubble */}
                  <div className={`relative px-4 py-3 rounded-2xl text-[14px] leading-relaxed whitespace-pre-wrap min-w-[120px] ${
                    msg.role === "user" 
                      ? "bg-gradient-to-br from-[#FF5C1A] to-orange-600 text-white rounded-tr-sm shadow-[0_4px_14px_rgba(255,92,26,0.25)]" 
                      : "bg-[#141228] border border-white/5 text-gray-200 rounded-tl-sm shadow-xl"
                  }`}>
                    <div className="pb-3">{msg.content}</div>
                    
                    {/* Telegram uslubidagi Vaqt */}
                    <div className={`absolute bottom-1.5 right-3 text-[10px] font-mono flex items-center gap-1 ${
                      msg.role === "user" ? "text-orange-200" : "text-gray-500"
                    }`}>
                      {formatTime(msg.timestamp)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Yozayotgan holati */}
            {isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[80%] mr-auto">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 bg-[#FF5C1A]/10 border border-[#FF5C1A]/30 text-[#FF5C1A]">
                  <Bot size={16} />
                </div>
                <div className="px-5 py-4 rounded-2xl bg-[#141228] border border-white/5 rounded-tl-sm shadow-xl flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FF5C1A] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-2 h-2 bg-[#FF5C1A] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 bg-[#FF5C1A] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-[#0F0E1C] border-t border-white/5 shrink-0 z-10">
            <form onSubmit={handleSend} className="max-w-4xl mx-auto relative flex items-end gap-2 bg-[#141228] border border-white/10 rounded-2xl p-2 focus-within:border-[#FF5C1A]/50 transition-colors shadow-inner">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="AI ga savol bering yoki g'oya so'rang..."
                className="w-full max-h-32 min-h-[44px] bg-transparent resize-none text-sm text-white px-3 py-3 outline-none placeholder-gray-500 custom-scrollbar"
                rows={1}
              />
              <motion.button
                type="submit"
                disabled={!input.trim() || isLoading}
                whileHover={input.trim() && !isLoading ? { scale: 1.05 } : {}}
                whileTap={input.trim() && !isLoading ? { scale: 0.95 } : {}}
                className="w-11 h-11 shrink-0 rounded-xl bg-[#FF5C1A] text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(255,92,26,0.3)] transition-opacity mb-0.5 mr-0.5"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={18} className="ml-1" />}
              </motion.button>
            </form>
          </div>

        </div>
      </div>
    </DashboardBase>
  );
}