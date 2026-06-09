"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Barcha maydonlar uchun state
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    phone_number: "",
    password: "",
    password_confirm: "",
    picture: null as File | null,
  });

  const [verificationCode, setVerificationCode] = useState("");
  const router = useRouter();

  // Telefon raqamini chiroyli formatlash: +998 (XX) XXX-XX-XX
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    
    // Agar foydalanuvchi o'chirib tashlayotgan bo'lsa va faqat kod qolgan bo'lsa
    if (val === '+998' || val === '+998 ' || val === '+99') {
      setFormData({ ...formData, phone_number: "" });
      return;
    }
    
    // Faqat raqamlarni ajratib olamiz
    let raw = val.replace(/\D/g, '');
    
    // Agar boshida 998 bo'lsa olib tashlaymiz (keyin o'zimiz qo'shamiz)
    if (raw.startsWith('998')) {
      raw = raw.slice(3);
    }
    raw = raw.slice(0, 9); // Faqat 9 ta raqam qolishi kerak
    
    let formatted = '+998';
    if (raw.length > 0) {
      formatted += ' (' + raw.substring(0, 2);
    }
    if (raw.length >= 3) {
      formatted += ') ' + raw.substring(2, 5);
    }
    if (raw.length >= 6) {
      formatted += '-' + raw.substring(5, 7);
    }
    if (raw.length >= 8) {
      formatted += '-' + raw.substring(7, 9);
    }

    setFormData({ ...formData, phone_number: formatted });
  };

  // 1-qadam: Validatsiya va Emailga kod yuborish
 // 1-qadam: Validatsiya, rasm bilan jo'natish va Emailga kod so'rash
  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (formData.password !== formData.password_confirm) {
      setErrorMsg("Parollar mos kelmadi!");
      return;
    }

    setIsLoading(true);

    const backendPhone = "+" + formData.phone_number.replace(/\D/g, "");

    // Rasm fayli bo'lgani uchun FormData ishlatamiz
    const submitData = new FormData();
    submitData.append("username", formData.username);
    submitData.append("email", formData.email);
    submitData.append("password", formData.password);
    submitData.append("first_name", formData.first_name);
    submitData.append("last_name", formData.last_name);
    submitData.append("phone_number", backendPhone);
    if (formData.picture) {
      submitData.append("picture", formData.picture);
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/register/", {
        method: "POST",
        // Diqqat: FormData ishlatganda 'Content-Type' ni qo'lda yozmaysiz, brauzer o'zi 'multipart/form-data' ni chegarasi (boundary) bilan qo'yadi
        body: submitData,
      });

      const data = await response.json();

      if (response.ok) {
        setIsLoading(false);
        setStep(2); // Muvaffaqiyatli saqlandi, kod yuborildi. 2-qadamga o'tamiz.
      } else {
        // Django serializerdan kelgan xatoliklarni chiqarish (masalan: "Bu username band")
        const errorText = data.detail || Object.values(data)[0] || "Xatolik yuz berdi";
        setErrorMsg(String(errorText));
        setIsLoading(false);
      }
    } catch (error) {
      setErrorMsg("Server bilan aloqa yo'q.");
      setIsLoading(false);
    }
  };

  // 2-qadam: Kodni tasdiqlash (/verify-email/)
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("http://127.0.0.1:8000/verify-email/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email, // 1-qadamda kiritilgan email
          code: verificationCode, // Foydalanuvchi kiritgan 6 xonali kod
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsLoading(false);
        router.push("/login"); // Tasdiqlandi, loginga yo'naltiramiz
      } else {
        setErrorMsg(data.detail || "Tasdiqlash kodi xato.");
        setIsLoading(false);
      }
    } catch (error) {
      setErrorMsg("Server bilan aloqa yo'q.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-x-hidden font-sans text-white py-10">
      {/* ORQA FON */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-1/4 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse pointer-events-none" style={{ animationDelay: "2s" }}></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg bg-white/[0.02] backdrop-blur-3xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_0_80px_rgba(0,0,0,0.8)] ring-1 ring-white/5"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center justify-center gap-2 mb-2">
              <span className="text-4xl">🤖</span>
              <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 tracking-tighter">SMM AI</h1>
            </motion.div>
          </Link>
          <p className="text-gray-400 text-sm tracking-wide">Yangi hisob yaratish</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-sm text-center">
            {errorMsg}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <form onSubmit={handleSendCode} className="space-y-4">
                
                {/* 1. Ism va Familiya */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Ismingiz" required className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder-gray-500" onChange={(e) => setFormData({...formData, first_name: e.target.value})} />
                  <input type="text" placeholder="Familiyangiz" required className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder-gray-500" onChange={(e) => setFormData({...formData, last_name: e.target.value})} />
                </div>

                {/* 2. Username va Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                    <input type="text" placeholder="Username" required className="w-full bg-white/5 border border-white/10 text-white rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder-gray-500" onChange={(e) => setFormData({...formData, username: e.target.value})} />
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    </div>
                    <input type="email" placeholder="Email" required className="w-full bg-white/5 border border-white/10 text-white rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder-gray-500" onChange={(e) => setFormData({...formData, email: e.target.value})} />
                  </div>
                </div>

                {/* 3. Telefon raqam (Formatlangan) */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <input 
                    type="text" 
                    placeholder="+998 (__) ___-__-__" 
                    value={formData.phone_number}
                    onChange={handlePhoneChange}
                    required 
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder-gray-500 tracking-wider font-mono text-sm" 
                  />
                </div>

                {/* 4. Rasm (Picture) yuklash */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                  </div>
                  <input type="file" accept="image/*" className="w-full bg-white/5 border border-white/10 text-gray-400 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all file:mr-4 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-500/10 file:text-blue-400 hover:file:bg-blue-500/20" onChange={(e) => setFormData({...formData, picture: e.target.files?.[0] || null})} />
                </div>

                {/* 5. Parol va Parolni tasdiqlash */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                    </div>
                    <input type={showPassword ? "text" : "password"} placeholder="Parol" required className="w-full bg-white/5 border border-white/10 text-white rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder-gray-500 text-sm" onChange={(e) => setFormData({...formData, password: e.target.value})} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white transition-colors">
                      {showPassword ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>}
                    </button>
                  </div>

                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-500 transition-colors">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                    </div>
                    <input type={showConfirmPassword ? "text" : "password"} placeholder="Parolni takrorlash" required className="w-full bg-white/5 border border-white/10 text-white rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder-gray-500 text-sm" onChange={(e) => setFormData({...formData, password_confirm: e.target.value})} />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white transition-colors">
                      {showConfirmPassword ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>}
                    </button>
                  </div>
                </div>

                {/* Tugma ichidagi div orqali scale qilamiz shunda scroll muammosi umuman bo'lmaydi */}
                <div className="pt-2">
                  <motion.button 
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading}
                    className="w-full relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isLoading ? <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> : "Davom etish"}
                  </motion.button>
                </div>
              </form>

              {/* Ijtimoiy tarmoqlar */}
              <div className="flex items-center my-6">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="px-4 text-xs font-medium text-gray-500 uppercase tracking-widest">Yoki</span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>
              <div className="space-y-4">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full relative flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-3 px-4 rounded-xl transition-all group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  <span>Instagram</span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full relative flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-3 px-4 rounded-xl transition-all group overflow-hidden">
                  <div className="absolute inset-0 bg-[#1877F2] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <svg className="w-5 h-5 text-[#1877F2] group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  <span>Facebook</span>
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <form onSubmit={handleVerify} className="space-y-6">
                <div className="text-center p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl mb-2">
                  <p className="text-sm text-blue-300">
                    <span className="font-bold text-white">{formData.email}</span> manziliga tasdiqlash kodi yuborildi.
                  </p>
                </div>
                <input 
                  type="text" required maxLength={6} placeholder="000000" 
                  className="w-full bg-white/5 border border-white/10 text-white text-center text-3xl tracking-[0.5em] rounded-xl px-4 py-6 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder-gray-600"
                  onChange={(e) => setVerificationCode(e.target.value)}
                />
                <motion.button 
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading || verificationCode.length < 6}
                  className="w-full relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all disabled:opacity-50 flex justify-center"
                >
                  {isLoading ? <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> : "Hisobni faollashtirish"}
                </motion.button>
                <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-gray-400 hover:text-white transition-colors mt-2">
                  Orqaga qaytish
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">Hisobingiz bormi? <Link href="/login" className="text-white hover:text-blue-400 font-bold transition-colors underline-offset-4 hover:underline">Tizimga kirish</Link></p>
        </div>
      </motion.div>
    </div>
  );
}