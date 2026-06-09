"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  // --- HOLATLAR (STATES) ---
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  
  // Oynalarni ochish/yopish
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);

  // Kommentariya
  const [commentText, setCommentText] = useState("");
  const [commentsList, setCommentsList] = useState([
    { user: "jasur_dev", text: "Bu rostdan ham AI yordamida qilindimi? Zo'r! 🔥" },
    { user: "smm_pro", text: "Qachon ishga tushadi? Kutib qoldik!" }
  ]);

  // Uzatish (Share)
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]); // Belgilangan foydalanuvchilar ro'yxati
  const shareUsers = [
    { id: 1, name: "jasur_dev", img: "https://i.pravatar.cc/150?img=11" },
    { id: 2, name: "ai_marketer", img: "https://i.pravatar.cc/150?img=12" },
    { id: 3, name: "dilshod.smm", img: "https://i.pravatar.cc/150?img=33" },
    { id: 4, name: "startup_uzb", img: "https://i.pravatar.cc/150?img=47" },
  ];

  // Komment qo'shish
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim() !== "") {
      setCommentsList([...commentsList, { user: "mening_profilim", text: commentText }]);
      setCommentText(""); 
    }
  };

  // Userni belgilash/olib tashlash
  const toggleUser = (id: number) => {
    if (selectedUsers.includes(id)) {
      setSelectedUsers(selectedUsers.filter(userId => userId !== id));
    } else {
      setSelectedUsers([...selectedUsers, id]);
    }
  };

  // Uzatishni tasdiqlash
  const handleSendShare = () => {
    console.log("Yuborildi:", selectedUsers);
    setSelectedUsers([]); // Belgilanganlarni tozalash
    setShowShare(false);  // Oynani yopish
    // Bu yerda tepadan tushadigan "Yuborildi" degan xabar qo'shish mumkin
  };

  const mainVideo = "/video.mp4";
  const profileImage = "https://i.pravatar.cc/150?img=68"; 
  const audioImage = "https://i.pravatar.cc/150?img=5";

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative font-sans">
      
      {/* 1. ORQA FON */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 h-screen flex flex-col lg:flex-row items-center justify-center lg:justify-between pt-20 lg:pt-0 gap-12">
        
        {/* CHAP QISM */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8 }}
          className="max-w-xl text-center lg:text-left mt-10 lg:mt-0"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 font-semibold text-sm mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            2026 Texnologiyasi
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black mb-6 leading-tight lg:leading-[1.1]">
            SMM <br className="hidden lg:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-white">
              XODIM AI
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg sm:text-xl mb-10 lg:border-l-2 lg:border-blue-500 lg:pl-6 max-w-md mx-auto lg:mx-0">
            Instagram profilni to'liq sun'iy intellektga topshiring. Bitta matn orqali cheksiz vizual kontent yarating.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Link href="/login" className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              Tizimga kirish
            </Link>
          </div>
        </motion.div>

        {/* O'NG QISM: Telefon Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3, duration: 0.8 }} 
          className="relative shrink-0 scale-90 sm:scale-100 lg:scale-110"
        >
          <div className="w-[320px] h-[650px] bg-black border-[14px] border-[#1e1e1e] rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden ring-1 ring-white/10">
            
            {/* Dynamic Island */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-50"></div>
            
            {/* Yon tugmalar */}
            <div className="absolute top-24 -left-4 w-1.5 h-12 bg-[#2a2a2a] rounded-l-md"></div>
            <div className="absolute top-40 -left-4 w-1.5 h-12 bg-[#2a2a2a] rounded-l-md"></div>
            <div className="absolute top-32 -right-4 w-1.5 h-16 bg-[#2a2a2a] rounded-r-md"></div>

            {/* Shisha porlashi */}
            <div className="absolute top-0 left-[-50%] w-[200%] h-full bg-gradient-to-tr from-transparent via-white/5 to-transparent -rotate-45 pointer-events-none z-40"></div>

            {/* Header */}
            <div className="absolute top-0 w-full pt-10 pb-4 px-5 bg-gradient-to-b from-black/80 to-transparent z-20 flex justify-between items-center text-white">
              <span className="font-bold text-xl drop-shadow-md tracking-tight">Reels</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 drop-shadow-md"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
            </div>

            {/* Video */}
            <div className="w-full h-full relative bg-[#121212]">
              <video autoPlay loop muted playsInline className="w-full h-full object-cover" src={mainVideo} />
            </div>

            {/* Ikonkalar qatori */}
            <div className="absolute right-3 bottom-20 flex flex-col gap-6 z-20 text-white items-center drop-shadow-lg">
              <motion.div whileTap={{ scale: 0.8 }} onClick={() => setIsLiked(!isLiked)} className="flex flex-col items-center gap-1 cursor-pointer">
                <svg viewBox="0 0 24 24" fill={isLiked ? "#ff3040" : "none"} stroke={isLiked ? "#ff3040" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`w-8 h-8 transition-colors duration-300 ${isLiked ? "scale-110" : ""}`}>
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <span className="text-xs font-semibold mt-1">{isLiked ? "124K" : "123K"}</span>
              </motion.div>
              
              <motion.div whileTap={{ scale: 0.8 }} onClick={() => setShowComments(true)} className="flex flex-col items-center gap-1 cursor-pointer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 scale-x-[-1]"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                <span className="text-xs font-semibold mt-1">3.2K</span>
              </motion.div>
              
              <motion.div whileTap={{ scale: 0.8 }} onClick={() => setShowShare(true)} className="flex flex-col items-center gap-1 cursor-pointer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                <span className="text-xs font-semibold mt-1">850</span>
              </motion.div>
              
              <div className="flex flex-col items-center gap-1 mt-2">
                <div className="w-9 h-9 rounded-md bg-black/50 border-2 border-white/50 overflow-hidden flex items-center justify-center p-1">
                   <img src={audioImage} alt="audio" className="w-full h-full object-cover rounded-full animate-[spin_4s_linear_infinite]" />
                </div>
              </div>
            </div>
            
            {/* Pastki profil qismi */}
            <div className="absolute bottom-6 left-4 right-16 z-20 drop-shadow-lg text-white">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-full bg-blue-500 overflow-hidden border border-white/50">
                  <img src={profileImage} alt="profile" className="w-full h-full object-cover" />
                </div>
                <span className="text-sm font-bold">smm_ai_official</span>
                <span 
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`px-2 py-1 text-[10px] font-bold rounded-md cursor-pointer transition-all ${isFollowing ? "bg-white/20 border border-transparent" : "border border-white bg-transparent"}`}
                >
                  {isFollowing ? "Following" : "Follow"}
                </span>
              </div>
              <p className="text-sm font-medium leading-tight text-gray-100">
                AI orqali yaratilgan mukammal kontent. Buni siz ham qila olasiz! 🚀 <br/> <span className="font-bold text-white">#smm #ai #reels</span>
              </p>
            </div>

            {/* ---------------- MODALS ---------------- */}
            <AnimatePresence>
              {(showComments || showShare) && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => { setShowComments(false); setShowShare(false); setSelectedUsers([]); }}
                  className="absolute inset-0 bg-black/60 z-30"
                />
              )}
            </AnimatePresence>

            {/* 1. Kommentariyalar Oynasi */}
            <AnimatePresence>
              {showComments && (
                <motion.div 
                  initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="absolute bottom-0 w-full h-[65%] bg-[#262626] rounded-t-3xl z-40 flex flex-col"
                >
                  <div className="flex justify-center p-3">
                    <div className="w-12 h-1 bg-gray-500 rounded-full"></div>
                  </div>
                  <h3 className="text-center font-bold text-sm border-b border-gray-700 pb-3">Comments</h3>
                  
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {commentsList.map((c, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-600 shrink-0 overflow-hidden"><img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="user" /></div>
                        <div>
                          <span className="text-xs font-bold text-gray-300 mr-2">{c.user}</span>
                          <p className="text-sm text-white">{c.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Komment yozish inputi (Samolyotcha bilan va pastki ramkaga moslangan) */}
                  <div className="p-4 pb-8 border-t border-gray-700 bg-[#262626]">
                    <form onSubmit={handleAddComment} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500 shrink-0 overflow-hidden"><img src={profileImage} alt="me" /></div>
                      <input 
                        type="text" 
                        placeholder="Add a comment..." 
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="flex-1 bg-transparent text-sm focus:outline-none text-white placeholder-gray-400"
                      />
                      <button type="submit" className="text-blue-500 p-1 disabled:opacity-30 transition-opacity" disabled={!commentText}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 -rotate-45 relative top-[-2px] left-[2px]">
                          <line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {/* 2. Uzatish (Share) Oynasi */}
            <AnimatePresence>
              {showShare && (
                <motion.div 
                  initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="absolute bottom-0 w-full bg-[#262626] rounded-t-3xl z-40 flex flex-col p-4 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
                >
                  <div className="flex justify-center mb-4"><div className="w-12 h-1 bg-gray-500 rounded-full"></div></div>
                  
                  {/* Share Users */}
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {shareUsers.map((user) => {
                      const isSelected = selectedUsers.includes(user.id);
                      return (
                        <div key={user.id} onClick={() => toggleUser(user.id)} className="flex flex-col items-center gap-1 cursor-pointer transition">
                          <div className={`relative w-14 h-14 rounded-full overflow-hidden border-[2.5px] transition-all duration-300 ${isSelected ? "border-blue-500 scale-105" : "border-transparent"}`}>
                            <img src={user.img} alt={user.name} className="w-full h-full object-cover" />
                            {/* Ko'k ptichka (Belgilangan bo'lsa) */}
                            {isSelected && (
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <div className="bg-blue-500 rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                              </div>
                            )}
                          </div>
                          <span className="text-[10px] text-center text-gray-300 truncate w-full">{user.name}</span>
                        </div>
                      )
                    })}
                  </div>
                  
                  <div className="relative mt-2">
                    <input type="text" placeholder="Search..." className="w-full bg-[#363636] rounded-xl px-4 py-2 text-sm focus:outline-none placeholder-gray-400" />
                  </div>

                  {/* Agar kamida 1 kishi belgilansa "Yuborish" tugmasi chiqadi */}
                  <AnimatePresence>
                    {selectedUsers.length > 0 && (
                      <motion.button 
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: "1rem" }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        onClick={handleSendShare}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-colors shadow-lg"
                      >
                        Yuborish ({selectedUsers.length})
                      </motion.button>
                    )}
                  </AnimatePresence>

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      </main>
    </div>
  );
}