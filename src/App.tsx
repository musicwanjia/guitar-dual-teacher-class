import React, { useState, useEffect } from "react";
import Slideshow from "./components/Slideshow";
import MiniProgram from "./components/MiniProgram";
import DesktopExporter from "./components/DesktopExporter";
import { 
  Tv, 
  Smartphone, 
  Monitor, 
  Music, 
  Clock, 
  User, 
  School, 
  Award, 
  Compass, 
  CheckCircle,
  HelpCircle,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"ppt" | "mini" | "pack">("ppt");
  const [timeStr, setTimeStr] = useState("2026-06-05 03:13:25 UTC");

  // Keep a clean clock display (initialized with the context's exact timing)
  useEffect(() => {
    const startSecs = new Date("2026-06-05T03:13:25Z").getTime();
    let tickCount = 0;
    
    const interval = setInterval(() => {
      tickCount++;
      const currentTickTime = new Date(startSecs + tickCount * 1000);
      const yyyy = currentTickTime.getUTCFullYear();
      const mm = String(currentTickTime.getUTCMonth() + 1).padStart(2, '0');
      const dd = String(currentTickTime.getUTCDate()).padStart(2, '0');
      const hh = String(currentTickTime.getUTCHours()).padStart(2, '0');
      const min = String(currentTickTime.getUTCMinutes()).padStart(2, '0');
      const ss = String(currentTickTime.getUTCSeconds()).padStart(2, '0');
      setTimeStr(`${yyyy}-${mm}-${dd} ${hh}:${min}:${ss} UTC`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDF9F2] text-slate-900 pb-12 relative overflow-x-hidden selection:bg-yellow-300">
      
      {/* Anime halftone Fixed fixed background texture */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-5 z-0"
        style={{
          backgroundImage: `
            radial-gradient(#1e1b4b 15%, transparent 16%),
            radial-gradient(#1e1b4b 15%, transparent 16%)
          `,
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px"
        }}
      />

      {/* Top Bespoke header bar with card style */}
      <header className="bg-white border-b-6 border-slate-950 px-6 py-4 relative z-10 sticky top-0 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-400 border-4 border-slate-950 rounded-xl flex items-center justify-center font-black text-2xl transform -rotate-6 shadow-[3px_3px_0_#1e1b4b] hover:rotate-3 transition duration-150">
              🎸
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight flex items-center gap-2">
                美美与共 · 乐动指尖
                <span className="text-xs bg-red-400 text-slate-950 border-2 border-slate-950 rounded px-1.5 py-0.2 font-black transform rotate-2">
                  双师精品课件
                </span>
              </h1>
              <p className="text-xs text-slate-500 font-extrabold tracking-wide uppercase mt-0.5">
                GUITAR DUAL-TEACHER ACTIVE EDUCATION PLATFORM V2.0
              </p>
            </div>
          </div>

          {/* Teacher metadata profiles */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-700">
            <div className="flex items-center gap-1.5 bg-[#FAF3E0] border-2 border-slate-950 px-3 py-1.5 rounded-lg shadow-[2px_2px_0_#000]">
              <School className="w-4 h-4 text-amber-700" />
              <span>附属中学呼和浩特分校</span>
            </div>
            
            <div className="flex items-center gap-1.5 bg-[#E8F8F5] border-2 border-slate-950 px-3 py-1.5 rounded-lg shadow-[2px_2px_0_#000]">
              <User className="w-4 h-4 text-emerald-700" />
              <span>郭泽 老师成果展示</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-900 border-2 border-slate-950 px-3 py-1.5 rounded-lg text-white shadow-[2px_2px_0_#000] font-mono">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>{timeStr}</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main navigation bento bar */}
      <main className="max-w-7xl mx-auto px-4 mt-8 relative z-10">
        
        {/* Course introductory overview card */}
        <section className="manga-card bg-white p-6 border-4 border-slate-950 rounded-2xl mb-8 relative">
          <div className="absolute top-4 right-4 bg-yellow-400 border-2 border-slate-950 px-2 py-0.5 rounded font-black text-xs transform rotate-2 animate-pulse">
            ★ HOT GEMS
          </div>
          <h2 className="text-2xl font-black mb-2 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-500 fill-yellow-500" /> 
            动漫双师美学，让初学吉他变得生动、饱满而纯粹！
          </h2>
          <p className="text-sm font-semibold text-slate-600 leading-relaxed max-w-4xl">
            本课件由郭泽老师专属定制设计。动漫化场景和拟人化豆包机器人助手，帮助学生快速克服起初读乐谱、记手势的认知痛苦，通过“人机声学捕获”智能调音，建立深厚音乐素养。支持网页端一键安装为 Windows/macOS 独立桌面程序，无边框全屏运行体验更完美！
          </p>
        </section>

        {/* Master Selector Navigation */}
        <nav className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab("ppt")}
            className={`btn-anime flex items-center gap-2 text-lg px-8 py-3.5 ${
              activeTab === "ppt" ? "bg-rose-400 text-slate-950 scale-105" : "bg-white text-slate-700"
            }`}
          >
            <Tv className="w-5 h-5" /> ① 20页动漫交互PPT课件
          </button>
          
          <button
            onClick={() => setActiveTab("mini")}
            className={`btn-anime flex items-center gap-2 text-lg px-8 py-3.5 ${
              activeTab === "mini" ? "bg-emerald-400 text-slate-950 scale-105" : "bg-white text-slate-700"
            }`}
          >
            <Smartphone className="w-5 h-5" /> ② 掌上吉他智能小程序
          </button>
          
          <button
            onClick={() => setActiveTab("pack")}
            className={`btn-anime flex items-center gap-2 text-lg px-8 py-3.5 ${
              activeTab === "pack" ? "bg-indigo-400 text-white scale-105" : "bg-white text-slate-700"
            }`}
          >
            <Monitor className="w-5 h-5" /> ③ 苹果/微软多端打包中心
          </button>
        </nav>

        {/* Active layout switcher with AnimatePresence */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === "ppt" && (
              <motion.div
                key="ppt"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                {/* 20 string slideshow frame */}
                <Slideshow />
              </motion.div>
            )}

            {activeTab === "mini" && (
              <motion.div
                key="mini"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
              >
                {/* WeChat smartphone frame */}
                <div className="md:col-span-5 flex justify-center">
                  <MiniProgram />
                </div>
                
                {/* Explainer card block next to smartphone */}
                <div className="md:col-span-7 space-y-6">
                  
                  <div className="manga-card bg-white p-6 border-4 border-slate-950 rounded-2xl relative">
                    <span className="absolute -top-3.5 left-4 bg-yellow-400 border-2 border-slate-950 text-slate-950 px-3 py-0.5 rounded text-xs font-black">功能亮点一</span>
                    <h3 className="text-xl font-black text-slate-900 mt-2 mb-3">六弦和弦模拟指板板</h3>
                    <p className="text-sm font-bold text-slate-600 leading-relaxed">
                      手机屏幕空间十分宝贵，但我们依然完美塞入了一个 1:1 响应、五品位高的真实指板！你可以点击顶部的 <b>C, G, Am, Em, F, D, Dm</b> 等徽章和弦，观察和弦指法与指甲背映射。双击更可以奏出优美的扫扫和弦，作为吉他伴奏极具治愈。
                    </p>
                  </div>

                  <div className="manga-card bg-white p-6 border-4 border-slate-950 rounded-2xl relative">
                    <span className="absolute -top-3.5 left-4 bg-cyan-400 border-2 border-slate-950 text-slate-950 px-3 py-0.5 rounded text-xs font-black">功能亮点二</span>
                    <h3 className="text-xl font-black text-slate-900 mt-2 mb-3">声学高精度音响调音</h3>
                    <p className="text-sm font-bold text-slate-600 leading-relaxed">
                      真正利用了麦克风实时输入信号！支持自校基频。我们内置了吉他专属的<b>自相关（Autocorrelation）音高捕捉算法</b>，只要对着麦克风拨响琴弦，系统便能立刻算准偏差音阶。无需外挂校音器，轻松将 1 至 6 弦调在国际标准声学振频。
                    </p>
                  </div>

                  <div className="manga-card bg-white p-6 border-4 border-slate-950 rounded-2xl relative">
                    <span className="absolute -top-3.5 left-4 bg-rose-400 border-2 border-slate-950 text-slate-950 px-3 py-0.5 rounded text-xs font-black">功能亮点三</span>
                    <h3 className="text-xl font-black text-slate-900 mt-2 mb-3">AI 豆包助教问答系统</h3>
                    <p className="text-sm font-bold text-slate-600 leading-relaxed">
                      通过精密的 Express-Vite 后端，连通了最新一代 GPT 大模型！我们将它赋予了机甲助教“豆包”的性格与人设。如果您在弹奏时手脚发空或者大横按手指太酸发酸，请尽管打字咨询他，他一定会充满干劲并给出职业性的纠偏建议哦。
                    </p>
                  </div>

                </div>
              </motion.div>
            )}

            {activeTab === "pack" && (
              <motion.div
                key="pack"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                {/* Desktop packer installers and instruction cards */}
                <DesktopExporter />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>

      {/* Humble craft line footer */}
      <footer className="max-w-7xl mx-auto px-4 mt-16 text-center select-none relative z-10">
        <div className="h-0.5 bg-slate-300 w-full mb-6"></div>
        <p className="text-xs text-slate-400 font-extrabold uppercase tracking-widest font-mono">
          © 2026 郭泽老师 · 乐动指尖动漫双师吉他教室 // Powered by Google AI Studio Build
        </p>
        <p className="text-[10px] text-slate-400 font-bold mt-1.5">
          教学成果展示与交互实践：呼和浩特分校 · 美美与共
        </p>
      </footer>

    </div>
  );
}
