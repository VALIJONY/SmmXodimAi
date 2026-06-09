"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Play, Eye, Heart, Film, Zap, ChevronRight, Loader, Camera } from "lucide-react";
import DashboardBase from "../components/DashboardBase";

// Ranglar jamlanmasi
const C = { orange: "#FF5C1A", purple: "#9D78FF", pink: "#EC4899", green: "#2EE89A" };

// Statik ma'lumotlar (komponentdan tashqarida saqlash qulayroq va xavfsiz)
const STATS = [
  { label: "Yaratilgan", value: "24", unit: "video", trend: "+6 bu hafta", icon: Film, color: C.orange },
  { label: "Ko'rishlar", value: "1.8M", unit: "jami", trend: "+12%", icon: Eye, color: C.purple },
  { label: "Engagement", value: "8.4%", unit: "", trend: "+2.1%", icon: Heart, color: C.pink },
  { label: "AI Kredit", value: "87", unit: "/100", trend: "", icon: Zap, color: C.green },
];

const RECENT_VIDEOS = [
  { title: "Teri hamyon reklama", platform: "Instagram", views: "24.2K", duration: "0:38", color: C.orange },
  { title: "Kofe menyu launch", platform: "TikTok", views: "89.4K", duration: "0:42", color: C.purple },
];

export default function Dashboard() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState<any>(null);
  const [lang, setLang] = useState("O'zbek");
  const [platform, setPlatform] = useState("Instagram Reels");

  const generate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setScript(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ 
            role: "user", 
            content: `SMM video ssenariy yoz. ${lang} tilida ${platform} uchun yoz. Biznes: ${prompt}. Faqat JSON qaytar: {"title":"...","hook":"...","scenes":[{"index":1,"voiceover":"...","visual":"...","duration":5}],"cta":"...","hashtags":["#..."],"music":"..."} 4 sahna.` 
          }],
        }),
      });
      const data = await res.json();
      const txt = data.content[0].text.replace(/```json|```/g, "").trim();
      setScript(JSON.parse(txt));
    } catch (e) { 
      console.error("AI Xatoligi", e); 
    }
    setLoading(false);
  };

  return (
    <DashboardBase 
      title="Bosh sahifa" 
      subtitle="Bugun qanday mo'jiza yaratamiz?"
    >
      <div className="max-w-6xl mx-auto space-y-8 pb-10">
        
        {/* STATS QISMI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-[#0F0E1C] hover:bg-[#141228] border border-white/5 p-5 rounded-2xl transition-colors">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{s.label}</span>
                  <div className="p-2 rounded-lg bg-white/5"><Icon size={16} color={s.color} /></div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold font-mono" style={{ color: s.color }}>{s.value}</span>
                  <span className="text-xs text-gray-500">{s.unit}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">
          
          {/* CHAP TOMON: AI GENERATOR */}
          <div className="bg-[#0F0E1C] border border-white/5 rounded-3xl p-6 lg:p-8 flex flex-col shadow-lg relative overflow-hidden group">
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="p-2 rounded-xl bg-[#FF5C1A]/20 text-[#FF5C1A]"><Sparkles size={20} /></div>
              <h2 className="text-xl font-bold">AI Video Ssenariy</h2>
            </div>
            
            <textarea 
              value={prompt} 
              onChange={e => setPrompt(e.target.value)} 
              placeholder="Biznesingiz haqida qisqacha yozing..." 
              className="w-full min-h-[140px] bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5C1A] resize-none custom-scrollbar" 
            />
            
            <div className="flex flex-col sm:flex-row gap-3 mt-4 mb-6">
              <select value={lang} onChange={e => setLang(e.target.value)} className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF5C1A] text-gray-300">
                <option value="O'zbek">O'zbek tili</option>
                <option value="Russian">Rus tili</option>
              </select>
              <select value={platform} onChange={e => setPlatform(e.target.value)} className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF5C1A] text-gray-300">
                <option value="Instagram Reels">Instagram Reels</option>
                <option value="TikTok">TikTok</option>
              </select>
            </div>

            <motion.button 
              whileHover={{scale: 1.01}} 
              whileTap={{scale: 0.98}} 
              onClick={generate} 
              disabled={!prompt.trim() || loading} 
              className="w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 bg-gradient-to-r from-[#FF5C1A] to-orange-500 text-white disabled:opacity-50"
            >
              {loading ? <Loader size={18} className="animate-spin" /> : <><Sparkles size={18} /> Generatsiya qilish</>}
            </motion.button>

            {/* NATIJA QISMI */}
            <AnimatePresence>
              {script && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-8 pt-8 border-t border-white/10">
                  <div className="bg-[#FF5C1A]/5 border border-[#FF5C1A]/20 rounded-2xl p-6">
                    <h3 className="text-lg font-bold mb-2">{script.title}</h3>
                    <div className="text-sm text-[#FF5C1A] font-medium mb-6 bg-[#FF5C1A]/10 p-3 rounded-lg flex gap-2"><span>🔥</span> <span>{script.hook}</span></div>
                    <div className="space-y-4">
                      {script.scenes?.map((sc: any) => (
                        <div key={sc.index} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                          <div className="text-[#FF5C1A] font-mono font-bold text-lg">0{sc.index}</div>
                          <div className="flex-1">
                            <div className="text-sm font-semibold mb-1">{sc.voiceover}</div>
                            <div className="text-xs text-gray-400 font-mono"><Camera size={12} className="inline mr-1" />{sc.visual}</div>
                          </div>
                          <div className="text-xs text-gray-500 font-mono bg-black/30 px-2 py-1 rounded-md h-max">{sc.duration}s</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* O'NG TOMON: LOYIHALAR */}
          <div className="flex flex-col gap-6">
            <div className="bg-[#0F0E1C] border border-white/5 rounded-3xl p-6">
              <h3 className="font-bold text-sm uppercase text-gray-300 mb-6">So'nggi loyihalar</h3>
              {RECENT_VIDEOS.map((v, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors border border-transparent">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0"><Play size={16} color={v.color} /></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate mb-1">{v.title}</p>
                    <div className="text-[10px] text-gray-500 font-mono"><span style={{ color: v.color }}>{v.platform}</span> • {v.views} views</div>
                  </div>
                  <ChevronRight size={14} className="text-gray-600" />
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </DashboardBase>
  );
}