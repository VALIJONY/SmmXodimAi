    "use client";

    import { useState, useEffect } from "react";
    import { motion } from "framer-motion";
    import { Sparkles, BarChart2, Calendar, Settings, TrendingUp, LogOut, Loader,MessageSquare } from "lucide-react";
    import Link from "next/link";
    import { useRouter, usePathname } from "next/navigation";

    const BASE_URL = "http://127.0.0.1:8000";

    // Avtorizatsiya talab qilmaydigan ochiq sahifalar ro'yxati
    const PUBLIC_PAGES = ["/login", "/register", "/forgot-password", "/"];

    const NAV = [
    { path: "/dashboard", label: "Bosh sahifa", icon: BarChart2 },
    { path: "/dashboard/create", label: "Kontent yaratish", icon: Sparkles },
    { path: "/chat", label: "AI Chat", icon: MessageSquare },
    { path: "/dashboard/analytics", label: "Analitika", icon: TrendingUp },
    { path: "/dashboard/calendar", label: "Kalendar", icon: Calendar },
    { path: "/profile", label: "Sozlamalar", icon: Settings },
    ];

    interface DashboardBaseProps {
    children: React.ReactNode;
    title: string;
    subtitle: string;
    }

    export default function DashboardBase({ children, title, subtitle }: DashboardBaseProps) {
    const router = useRouter();
    const pathname = usePathname();
    
    const [profile, setProfile] = useState<any>({});
    const [loading, setLoading] = useState(true);

    // Hozirgi sahifa ochiq sahifami yoki yo'qligini aniqlash
    const isPublicPage = PUBLIC_PAGES.includes(pathname);

    useEffect(() => {
    const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");
    if (!token) {
        window.location.href = "/login";
    } else {
        fetchProfile();
    }
}, []); // pathname ga bog'liq bo'lmasin, komponent yuklanganda tekshirsin

    const fetchProfile = async () => {
        try {
        const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");
        
        if (!token) {
            window.location.href = "/login";
            return;
        }

        const res = await fetch(`${BASE_URL}/api/profile/`, {
            headers: { 
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
            }
        });

        if (res.ok) {
            const data = await res.json();
            setProfile(data);
        } else {
            if (res.status === 401 || res.status === 403) {
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            window.location.href = "/login";
            return;
            }
            console.error("Backenddan xato qaytdi:", res.status);
        }
        } catch (error) {
        console.error("Profil yuklanmadi", error);
        } finally {
        setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
        const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");
        const refresh = localStorage.getItem("refresh_token") || sessionStorage.getItem("refresh_token");
        
        if (token) {
            await fetch(`${BASE_URL}/api/auth/logout/`, {
            method: "POST",
            headers: { 
                "Authorization": `Bearer ${token}`, 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ refresh: refresh })
            });
        }
        } catch (e) {
        console.error("Logout xatoligi:", e);
        } finally {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        sessionStorage.removeItem("access_token");
        sessionStorage.removeItem("refresh_token");
        window.location.href = "/login";
        }
    };

    // Agar yuklanish jarayoni bo'lsa va bu ochiq sahifa bo'lmasa, loader ko'rsatamiz
    if (loading && !isPublicPage) {
        return (
        <div className="h-screen bg-[#07060E] flex flex-col items-center justify-center">
            <Loader className="animate-spin text-[#FF5C1A] w-10 h-10 mb-4" />
            <p className="text-gray-400 font-mono text-sm">SMM AI yuklanmoqda...</p>
        </div>
        );
    }

    // AGAR FOYDALANUVCHI LOGIN YOKI OCHIQ SAHIFADA BO'LSA, FAQAT SHU SAHIFANING O'ZINI KO'RSATAMIZ (Sidebar va Headerlarsiz)
    if (isPublicPage) {
        return <>{children}</>;
    }

    // AGAR YUKLANIB BO'LGAN VA HIMOYALANGAN SAHIFADA BO'LSA, TO'LIQ INTERFEYSNI CHIQARAMIZ
    return (
        <div className="h-screen flex overflow-hidden font-sans text-[#F0ECF8] bg-[#07060E]">
        
        {/* ── SIDEBAR ── */}
        <div className="w-[80px] lg:w-[240px] flex flex-col justify-between py-6 lg:py-8 px-3 lg:px-4 bg-[#09081A] border-r border-white/5 shrink-0 transition-all duration-300 z-20">
            
            <div>
            {/* Logo */}
            <Link href="/dashboard" className="flex flex-col items-center lg:items-start mb-10 px-2 group cursor-pointer no-underline text-[#F0ECF8]">
                <div className="text-xl lg:text-2xl font-black tracking-tighter">
                <span className="text-[#FF5C1A]">SMM</span> AI
                </div>
                <div className="hidden lg:block text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">
                Studio v1.0
                </div>
            </Link>

            {/* Navigatsiya */}
            <nav className="flex flex-col gap-2">
                {NAV.map((item) => {
                const active = pathname === item.path || (item.path !== "/dashboard" && pathname.startsWith(item.path));
                const Icon = item.icon;
                return (
                    <Link key={item.path} href={item.path} className="no-underline">
                    <motion.div 
                        whileHover={{ x: active ? 0 : 4 }}
                        className={`flex items-center gap-3 p-3 lg:px-4 lg:py-3 rounded-xl border-l-[3px] transition-all cursor-pointer ${
                        active ? "bg-[#FF5C1A]/10 border-[#FF5C1A] text-[#FF5C1A]" : "bg-transparent border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5"
                        }`}
                    >
                        <Icon size={18} className="shrink-0 mx-auto lg:mx-0" />
                        <span className={`text-sm font-medium hidden lg:block ${active ? "font-bold" : ""}`}>
                        {item.label}
                        </span>
                    </motion.div>
                    </Link>
                );
                })}
            </nav>
            </div>

            <div>
            {/* AI Status */}
            <div className="hidden lg:block p-3 rounded-xl bg-[#2EE89A]/10 border border-[#2EE89A]/20 mb-4">
                <div className="flex items-center gap-2">
                <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-2 h-2 rounded-full bg-[#2EE89A] shrink-0" />
                <span className="text-xs text-[#2EE89A] font-semibold">AI Online</span>
                </div>
                <div className="text-[10px] text-gray-500 font-mono mt-1 truncate">Claude 3.5 Sonnet</div>
            </div>

            {/* Profil Miniaturasi */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-center lg:justify-between px-1">
                <Link href="/profile" className="flex items-center gap-3 cursor-pointer group no-underline text-[#F0ECF8]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF5C1A] to-purple-600 flex items-center justify-center font-bold text-white shrink-0 overflow-hidden border-2 border-transparent group-hover:border-[#FF5C1A] transition-all">
                    {profile.picture ? (
                    <img src={profile.picture.startsWith("http") ? profile.picture : `${BASE_URL}${profile.picture}`} alt="User" className="w-full h-full object-cover" />
                    ) : (
                    profile.first_name?.charAt(0) || profile.username?.charAt(0) || "U"
                    )}
                </div>
                <div className="hidden lg:block">
                    <div className="text-sm font-bold truncate max-w-[100px] hover:text-[#FF5C1A] transition-colors">{profile.first_name || profile.username || "User"}</div>
                    <div className="text-xs text-gray-500">{profile.plan || "Free plan"}</div>
                </div>
                </Link>

                <motion.button 
                onClick={handleLogout} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                className="hidden lg:flex items-center justify-center p-2 text-gray-500 hover:text-[#FF5C1A] hover:bg-white/5 rounded-lg transition-colors border-none bg-transparent cursor-pointer"
                title="Tizimdan chiqish"
                >
                <LogOut size={18} />
                </motion.button>
            </div>
            </div>
        </div>

        {/* ── MAIN AREA ── */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
            
            {/* Header */}
            <header className="px-6 lg:px-10 py-6 border-b border-white/5 flex justify-between items-center bg-[#07060E]/50 backdrop-blur-md z-10 shrink-0">
            <div>
                <h1 className="text-2xl font-black tracking-tight">{title}</h1>
                <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
            </div>
            <div className="hidden sm:block text-xs font-mono text-gray-500 bg-white/5 px-4 py-2 rounded-lg border border-white/5">
                {new Date().toLocaleDateString("uz-UZ", { weekday: "short", day: "numeric", month: "long" })}
            </div>
            </header>

            {/* Content Scroll Area */}
            <main className="flex-1 overflow-y-auto px-6 lg:px-10 py-6 scroll-smooth custom-scrollbar">
            {children}
            </main>

        </div>

        <style dangerouslySetInnerHTML={{__html: `
            .custom-scrollbar::-webkit-scrollbar { width: 4px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.2); }
        `}} />
        </div>
    );
    }