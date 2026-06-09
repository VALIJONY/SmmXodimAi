"use client";

import React, { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Phone, Lock, Camera, Check, AlertCircle, Loader } from "lucide-react";
import DashboardBase from "../components/DashboardBase";

const BASE_URL = "http://127.0.0.1:8000";

interface ProfileData {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  picture: string | null;
}

interface MessageData {
  type: "success" | "error" | "";
  text: string;
}

// Responsive FormInput komponenti (Tailwind yordamida toza va tezkor)
const FormInput = ({ icon: Icon, label, ...props }: any) => {
  return (
    <div className="w-full">
      <label className="text-xs text-gray-400 font-medium mb-1.5 block tracking-wide">
        {label}
      </label>
      <div className="relative group">
        {/* Input focus bo'lganda ikonka rangi o'zgaradi */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#FF5C1A] transition-colors flex items-center pointer-events-none">
          <Icon size={14} />
        </div>
        <input
          {...props}
          className="w-full bg-white/[0.02] border border-white/10 focus:border-[#FF5C1A]/40 rounded-xl py-3 pl-11 pr-4 text-sm text-[#F0ECF8] placeholder-gray-500 outline-none transition-all focus:ring-4 focus:ring-[#FF5C1A]/10 font-sans"
        />
      </div>
    </div>
  );
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileData>({
    username: "",
    email: "",
    first_name: "",
    last_name: "",
    phone_number: "",
    picture: null,
  });

  const [passwords, setPasswords] = useState({
    password: "",
    confirm_password: "",
  });

  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);
  const [loadingPicture, setLoadingPicture] = useState(false);
  const [message, setMessage] = useState<MessageData>({ type: "", text: "" });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");
      if (!token) return;

      const res = await fetch(`${BASE_URL}/api/profile/`, {
        headers: {
          "Authorization": `Bearer ${token}`, 
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        const data = await res.json();
        setProfile(data);
      }
    } catch (err) {
      console.error("Profil yuklanishida xatolik:", err);
    }
  };

  const handleUpdateInfo = async (e: FormEvent) => {
    e.preventDefault();
    setLoadingProfile(true);
    showMsg("", "");
    try {
      const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");
      if (!token) return;

      const res = await fetch(`${BASE_URL}/api/profile/`, {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: profile.username,
          email: profile.email,
          first_name: profile.first_name,
          last_name: profile.last_name,
          phone_number: profile.phone_number,
        }),
      });

      if (res.ok) {
        showMsg("success", "Ma'lumotlar muvaffaqiyatli saqlandi.");
      } else {
        const errData = await res.json();
        showMsg("error", errData.error || "Xatolik yuz berdi.");
      }
    } catch (err) {
      showMsg("error", "Server bilan aloqa uzildi.");
    }
    setLoadingProfile(false);
  };

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoadingPicture(true);
    showMsg("", "");

    const formData = new FormData();
    formData.append("picture", file);

    try {
      const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");
      if (!token) return;

      const res = await fetch(`${BASE_URL}/api/profile/`, {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setProfile((prev) => ({ ...prev, picture: data.picture }));
        showMsg("success", "Profil rasmi yangilandi.");
      } else {
        showMsg("error", "Rasmni yuklashda xatolik yuz berdi.");
      }
    } catch (err) {
      showMsg("error", "Aloqa xatoligi.");
    }
    setLoadingPicture(false);
  };

  const handleUpdatePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!passwords.password || !passwords.confirm_password) {
      showMsg("error", "Iltimos, har ikkala parol maydonini to'ldiring.");
      return;
    }
    if (passwords.password !== passwords.confirm_password) {
      showMsg("error", "Kiritilgan parollar o'zaro mos kelmadi.");
      return;
    }

    setLoadingPassword(true);
    showMsg("", "");
    try {
      const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");
      if (!token) return;

      const res = await fetch(`${BASE_URL}/api/profile/change-password/`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          password: passwords.password,
          confirm_password: passwords.confirm_password,
        }),
      });

      if (res.ok) {
        showMsg("success", "Parol muvaffaqiyatli yangilandi.");
        setPasswords({ password: "", confirm_password: "" });
      } else {
        const errData = await res.json();
        showMsg("error", errData.error || "Parolni o'zgartirib bo'lmadi.");
      }
    } catch (err) {
      showMsg("error", "Xatolik yuz berdi.");
    }
    setLoadingPassword(false);
  };

  const showMsg = (type: "success" | "error" | "", text: string) => {
    setMessage({ type, text });
  };

  return (
    <DashboardBase title="Sozlamalar" subtitle="Foydalanuvchi ma'lumotlarini tahrirlash">
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-6">
        
        {/* Bildirishnomalar */}
        <AnimatePresence mode="wait">
          {message.text && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0 }}
              className={`p-4 rounded-xl text-sm flex items-center gap-3 border ${
                message.type === "success" 
                  ? "bg-[#2EE89A]/5 border-[#2EE89A]/20 text-[#2EE89A] shadow-[0_4px_12px_rgba(46,232,154,0.03)]" 
                  : "bg-red-500/5 border-red-500/20 text-red-400"
              }`}
            >
              {message.type === "success" ? <Check size={16} /> : <AlertCircle size={16} />}
              {message.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Responsive Grid Layout (Mobil uchun 1 ustun, Desktop uchun 2 ustun) */}
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">
          
          {/* CHAP USTUN: Rasm yuklash (Avatar) */}
          <div className="bg-[#0F0E1C] border border-white/5 rounded-2xl p-6 flex flex-col items-center gap-5 h-fit shadow-lg shadow-black/20">
            <div className="relative w-28 h-28 rounded-full overflow-hidden border border-white/5 group">
              <div className="w-full h-full position-relative">
                {profile.picture ? (
                  <img 
                    src={profile.picture.startsWith("http") ? profile.picture : `${BASE_URL}${profile.picture}`}
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-white/[0.02] border border-dashed border-white/10 flex items-center justify-center">
                    <User size={36} className="text-gray-500" />
                  </div>
                )}

                {/* Hover effekti */}
                <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer">
                  <Camera size={16} className="text-white" />
                  <span className="text-[10px] text-white font-semibold">Almashtirish</span>
                  <input 
                    type="file" 
                    onChange={handleImageChange} 
                    accept="image/*" 
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
                  />
                </div>
              </div>
            </div>

            {loadingPicture && (
              <div className="flex items-center gap-2 text-xs text-[#FF5C1A]">
                <Loader size={12} className="animate-spin" />
                Yuklanmoqda...
              </div>
            )}

            <div className="text-center">
              <div className="text-base font-bold tracking-tight">{profile.first_name || "Foydalanuvchi"}</div>
              <div className="text-xs font-mono text-gray-500 mt-1">@{profile.username || "username"}</div>
            </div>
          </div>

          {/* O'NG USTUN: Formalar */}
          <div className="flex flex-col gap-6">
            
            {/* Shaxsiy ma'lumotlar formasi */}
            <div className="bg-[#0F0E1C] border border-white/5 rounded-2xl p-6 sm:p-8 shadow-lg shadow-black/20">
              <div className="flex items-center gap-2 mb-6">
                <User size={16} className="text-[#FF5C1A]" />
                <span className="text-base font-bold tracking-tight">Shaxsiy ma'lumotlar</span>
              </div>
              
              <form onSubmit={handleUpdateInfo} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    icon={User}
                    label="Ism"
                    type="text"
                    value={profile.first_name || ""}
                    onChange={(e: any) => setProfile({...profile, first_name: e.target.value})}
                  />
                  <FormInput
                    icon={User}
                    label="Familiya"
                    type="text"
                    value={profile.last_name || ""}
                    onChange={(e: any) => setProfile({...profile, last_name: e.target.value})}
                  />
                </div>

                <FormInput
                  icon={User}
                  label="Foydalanuvchi nomi (Username)"
                  type="text"
                  value={profile.username || ""}
                  onChange={(e: any) => setProfile({...profile, username: e.target.value})}
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    icon={Mail}
                    label="Email manzili"
                    type="email"
                    value={profile.email || ""}
                    onChange={(e: any) => setProfile({...profile, email: e.target.value})}
                    required
                  />
                  <FormInput
                    icon={Phone}
                    label="Telefon raqam"
                    type="text"
                    placeholder="+998"
                    value={profile.phone_number || ""}
                    onChange={(e: any) => setProfile({...profile, phone_number: e.target.value})}
                  />
                </div>

                <motion.button 
                  type="submit" 
                  disabled={loadingProfile}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold bg-[#FF5C1A] text-white text-sm hover:shadow-[0_0_20px_rgba(255,92,26,0.3)] transition-all flex items-center justify-center gap-2 self-end cursor-pointer disabled:opacity-50"
                >
                  {loadingProfile && <Loader size={14} className="animate-spin" />}
                  O'zgarishlarni saqlash
                </motion.button>
              </form>
            </div>

            {/* Parol o'zgartirish formasi */}
            <div className="bg-[#0F0E1C] border border-white/5 rounded-2xl p-6 sm:p-8 shadow-lg shadow-black/20">
              <div className="flex items-center gap-2 mb-6">
                <Lock size={16} className="text-[#FF5C1A]" />
                <span className="text-base font-bold tracking-tight">Xavfsizlik & Parol</span>
              </div>
              
              <form onSubmit={handleUpdatePassword} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    icon={Lock}
                    label="Yangi parol"
                    type="password"
                    placeholder="••••••••"
                    value={passwords.password}
                    onChange={(e: any) => setPasswords({...passwords, password: e.target.value})}
                  />
                  <FormInput
                    icon={Lock}
                    label="Parolni tasdiqlash"
                    type="password"
                    placeholder="••••••••"
                    value={passwords.confirm_password}
                    onChange={(e: any) => setPasswords({...passwords, confirm_password: e.target.value})}
                  />
                </div>

                <motion.button 
                  type="submit" 
                  disabled={loadingPassword}
                  whileHover={{ scale: passwords.password && passwords.password === passwords.confirm_password ? 1.01 : 1 }}
                  whileTap={{ scale: passwords.password && passwords.password === passwords.confirm_password ? 0.99 : 1 }}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 self-end transition-all ${
                    passwords.password && passwords.password === passwords.confirm_password
                      ? "bg-[#FF5C1A] text-white hover:shadow-[0_0_20px_rgba(255,92,26,0.3)] cursor-pointer"
                      : "bg-white/5 text-gray-500 cursor-default"
                  }`}
                >
                  {loadingPassword && <Loader size={14} className="animate-spin" />}
                  Parolni yangilash
                </motion.button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </DashboardBase>
  );
}