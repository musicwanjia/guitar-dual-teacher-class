import React, { useState, useEffect } from "react";
import { synth } from "./AudioSynth";
import { Slide } from "../types";
import { 
  ChevronLeft, 
  ChevronRight, 
  Music, 
  Tv, 
  Play, 
  Square,
  HelpCircle, 
  Compass, 
  Volume2, 
  VolumeX, 
  Camera, 
  Terminal, 
  BookOpen, 
  CheckCircle,
  ThumbsUp, 
  Cpu, 
  Award, 
  Smile, 
  Sparkles,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Full List of 20 PPT Slides mapping out the entire lesson plan
const SLIDES: Slide[] = [
  {
    id: 1,
    stage: "封面 / COVER",
    title: "美美与共 · 乐动指尖",
    subtitle: "吉他智能动漫双师课",
    badge: "🎸 音乐与科技的究极碰撞",
    layout: "deck-cover",
    content: "郭泽 @ 附属中学呼和浩特分校成果展示",
    bgColor: "from-pink-100 via-rose-100 to-indigo-100",
    sfxSymbol: "BAM!",
    sfxPosition: { top: "10%", left: "5%" }
  },
  {
    id: 2,
    stage: "规划 / STAGE MAP",
    title: "冒险地图：核心关卡",
    subtitle: "查看本节课我们将共同点亮的四个音乐勋章",
    layout: "map",
    bgColor: "from-amber-50 to-orange-50"
  },
  {
    id: 3,
    stage: "第一关 / STAGE 1",
    title: "听觉审美与风格辨析",
    subtitle: "建立属于你自己的黄金耳朵",
    badge: "STAGE 1",
    layout: "section",
    bgColor: "from-blue-50 to-indigo-50"
  },
  {
    id: 4,
    stage: "第一关 / STAGE 1",
    title: "黄金耳朵：声音连连看",
    subtitle: "点击聆听四种吉他物理音响并匹配其独门技巧",
    layout: "exercise",
    bgColor: "from-purple-50 to-pink-50"
  },
  {
    id: 5,
    stage: "第一关 / STAGE 1",
    title: "自学吉他 · 灵感关键词",
    subtitle: "点击气泡词汇，解锁属于吉他手的神奇行话字典",
    layout: "concept",
    bgColor: "from-cyan-50 to-blue-50"
  },
  {
    id: 6,
    stage: "第二关 / STAGE 2",
    title: "读谱空间与指法密码",
    subtitle: "破解六线谱的神秘暗号与空间坐标",
    badge: "STAGE 2",
    layout: "section",
    bgColor: "from-emerald-50 to-teal-50"
  },
  {
    id: 7,
    stage: "第二关 / STAGE 2",
    title: "六线谱经典：周杰伦《彩虹》",
    subtitle: "周杰伦的浪漫和弦暗号，快按播放听听看吧！",
    layout: "chords",
    bgColor: "from-teal-50 to-cyan-50"
  },
  {
    id: 8,
    stage: "第二关 / STAGE 2",
    title: "谱面规则 ①：天线对应",
    subtitle: "空间映射逻辑：横着的线不代表真的琴横放哦！",
    layout: "anatomy",
    bgColor: "from-yellow-50 to-amber-50"
  },
  {
    id: 9,
    stage: "第二关 / STAGE 2",
    title: "谱面规则 ②：数字的神秘代号",
    subtitle: "数字代表品格，0 是天赐的空弦自由！",
    layout: "anatomy",
    bgColor: "from-yellow-100 to-orange-50"
  },
  {
    id: 10,
    stage: "第二关 / STAGE 2",
    title: "弦弦分明：六根琴弦的身份证",
    subtitle: "从粗至细：E A D G B E 六仙过海",
    layout: "exercise",
    bgColor: "from-sky-50 to-blue-50"
  },
  {
    id: 11,
    stage: "第二关 / STAGE 2",
    title: "左手按弦手：数字代指阵营",
    subtitle: "1 = 食指，2 = 中指，3 = 无名指，4 = 小指",
    layout: "anatomy",
    bgColor: "from-rose-50 to-pink-50"
  },
  {
    id: 12,
    stage: "第二关 / STAGE 2",
    title: "右手拨弦手：西班牙古典秘技",
    subtitle: "p = 拇指，i = 食指，m = 中指，a = 无名指",
    layout: "anatomy",
    bgColor: "from-indigo-50 to-teal-50"
  },
  {
    id: 13,
    stage: "第二关 / STAGE 2",
    title: "右手姿态：分解和弦 vs 自由扫弦",
    subtitle: "p-i-m-a 逐个击破，或是一扫而下的气吞山河",
    layout: "exercise",
    bgColor: "from-violet-50 to-fuchsia-50"
  },
  {
    id: 14,
    stage: "第三关 / STAGE 3",
    title: "人机互动 · 智能反馈系统",
    subtitle: "召唤机甲豆包助教加入战场，24小时在线评测手型！",
    badge: "STAGE 3",
    layout: "section",
    bgColor: "from-orange-50 to-red-50"
  },
  {
    id: 15,
    stage: "第三关 / STAGE 3",
    title: "智能豆包：右手拨弦技巧",
    subtitle: "点击呼叫机甲豆包，听他亲自讲解如何弹拨出浑厚的声音",
    layout: "interactive-doubao",
    bgColor: "from-blue-50 to-cyan-50"
  },
  {
    id: 16,
    stage: "第三关 / STAGE 3",
    title: "智能豆包：左手防砸音绝密姿势",
    subtitle: "点击豆包提问：“怎么按弦不容易发闷起杂音？”",
    layout: "interactive-doubao",
    bgColor: "from-pink-50 to-purple-50"
  },
  {
    id: 17,
    stage: "第四关 / STAGE 4",
    title: "云端共鸣与真琴破冰",
    subtitle: "告别像素的按键反馈，拥抱真实的指尖物理震颤",
    badge: "STAGE 4",
    layout: "section",
    bgColor: "from-red-50 to-amber-50"
  },
  {
    id: 18,
    stage: "第四关 / STAGE 4",
    title: "触感回馈：阻力与荣誉勋章",
    subtitle: "痛是暂时的！手指上的老茧是琴手独一无二的荣誉奖章",
    layout: "comparison",
    bgColor: "from-stone-150 to-amber-100"
  },
  {
    id: 19,
    stage: "第四关 / STAGE 4",
    title: "终极乐章：弹奏《小蜜蜂》",
    subtitle: "对照真实的单音简易谱，弹响你在吉他上的第一句旋律",
    layout: "exercise",
    bgColor: "from-amber-50 to-yellow-100"
  },
  {
    id: 20,
    stage: "任务完成 / CONCLUSION",
    title: "成就达成 / MISSION CLEAR!",
    subtitle: "恭喜郭泽老师与同学们全通关卡！下回吉他教室见",
    layout: "summary",
    bgColor: "from-emerald-50 to-green-100"
  }
];

// Interactive dictionary words cloud definitions
const WORD_DICTIONARY: Record<string, string> = {
  "木吉他": "通常由木质共鸣箱、琴颈、琴弦等结构组成，通过琴弦震动和木质箱体共鸣发出自然声响，是绝大部分吉他爱好者的起点！",
  "大横按": "吉他手的第一个‘新手大山’！用食指同时压住整整一品的所有琴弦，让横向的每一个音都发响。加油，多练就会征服！",
  "分解和弦": "将一个和弦里的各个单音按照一定顺序和节奏，先后弹响。比同时齐鸣多了一分温柔与诉说感。",
  "切音": "通过手掌边缘或者右手手指突然贴住震动中的琴弦，使声响瞬间静止的技巧。能给扫弦带来极强的动感与说唱节奏！",
  "变调夹": "常说的 Capo。夹在吉他不同的品格上，从而不改变一贯指法手型的前提下，直接升高整体歌曲对应的调式。",
  "爬格子": "所有大师都必做的一生功课！用左手食指、中指、无名指、小指依次在琴弦相邻品格上下挪移弹奏，锻炼手指独立性与肌肉精度。",
  "荣誉老茧": "手指尖因为长期和紧绷的琴金属弦物理压迫摩擦而增厚形成的茧子。起初会疼，一旦长出，就相当于戴上了一副‘透明吉他手套’！"
};

export default function Slideshow() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Slide 4 matching state
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [iconMatches, setIconMatches] = useState<Record<string, string>>({
    "温柔分解": "",
    "丰满柱式": "",
    "清脆拨片": "",
    "柔和扫弦": ""
  });
  const [matchingScore, setMatchingScore] = useState<number>(0);

  // Dictionary active word
  const [activeWord, setActiveWord] = useState<string>("木吉他");

  // Guitar Tab Rainbow active status
  const [isPlayingRainbow, setIsPlayingRainbow] = useState(false);
  const [rainbowActiveIndex, setRainbowActiveIndex] = useState(-1);

  // Doubao assistant voice control
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [spokenText, setSpokenText] = useState("");

  const currentSlide = SLIDES[currentIdx];

  // Stop synthesis on slide change
  useEffect(() => {
    setIsPlayingRainbow(false);
    setRainbowActiveIndex(-1);
    stopSpeaking();
  }, [currentIdx]);

  // Next and Previous handlers
  const handleNext = () => {
    if (currentIdx < SLIDES.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIdx]);

  // Audio Play Matching matching test cases
  const playMatchingFreq = (type: string) => {
    if (type === "分解") {
      synth.playFret(5, 0, 0);
      synth.playFret(4, 1, 0.15);
      synth.playFret(3, 2, 0.3);
    } else if (type === "柱式") {
      synth.strumChord([-1, 3, 2, 0, 1, 0], 0.05); // Simultaneous pluck
    } else if (type === "拨片") {
      // High bright pluck
      synth.playFrequency(329.63 * Math.pow(2, 5/12), 0);
      synth.playFrequency(329.63 * Math.pow(2, 7/12), 0.12);
    } else if (type === "扫弦") {
      // Gentle strum
      synth.strumChord([3, 2, 0, 0, 0, 3], 0.3);
    }
  };

  // Play Rainbow Tab
  const playRainbowMusic = async () => {
    if (isPlayingRainbow) {
      setIsPlayingRainbow(false);
      setRainbowActiveIndex(-1);
      return;
    }
    setIsPlayingRainbow(true);
    
    // Simplistic progression for Jay Chou's Rainbow
    // C -> Dm7 -> C/E -> Dm7
    const chordsList = [
      { name: "C", frets: [-1, 3, 2, 0, 1, 0] },
      { name: "Dm7", frets: [-1, -1, 0, 2, 1, 1] },
      { name: "C/E", frets: [0, 3, 2, 0, 1, 0] },
      { name: "Dm7", frets: [-1, -1, 0, 2, 1, 1] }
    ];

    for (let i = 0; i < chordsList.length; i++) {
      if (!isPlayingRainbow) break;
      setRainbowActiveIndex(i);
      
      // Pluck strings sequentially
      const c = chordsList[i];
      synth.strumChord(c.frets, 0.15);
      
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
    
    setIsPlayingRainbow(false);
    setRainbowActiveIndex(-1);
  };

  // Local Speak of Doubao utilizing Web Speech Synthesis
  const speakAsDoubao = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-CN";
      utterance.rate = 1.15;
      utterance.pitch = 1.25; // Energetic young robot voice

      utterance.onstart = () => {
        setIsSpeaking(true);
        setSpokenText(text);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      setIsSpeaking(true);
      setSpokenText(text + " (您的浏览器不支持真人语音播放，特此模拟豆包机器人发送弹幕哟！)");
      setTimeout(() => setIsSpeaking(false), 5000);
    }
  };

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Render slides according to designated layouts
  const renderSlideContent = () => {
    switch (currentSlide.layout) {
      case "deck-cover":
        return (
          <div className="flex flex-col items-center justify-center text-center py-10 px-6 relative h-full">
            <div className="absolute top-4 left-4 bg-yellow-400 border-4 border-slate-900 px-4 py-1 text-lg font-black transform -rotate-3 text-slate-900 shadow-[4px_4px_0px_#1e1b4b] rounded">
              {currentSlide.badge}
            </div>
            
            <motion.h1 
              initial={{ scale: 0.8, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-6xl md:text-8xl font-black mt-12 mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 drop-shadow-[5px_5px_0_#1e1b4b]"
              style={{ WebkitTextStroke: "2 px #1e1b4b" }}
            >
              {currentSlide.title}
            </motion.h1>
            
            <p className="text-3xl font-black bg-white border-4 border-slate-900 px-8 py-3 rounded transform rotate-2 text-slate-800 shadow-[8px_8px_0px_#d97706] mb-12">
              {currentSlide.subtitle}
            </p>

            <div className="flex items-center gap-4 bg-lime-100 border-4 border-slate-900 rounded-xl px-6 py-3 shadow-[5px_5px_0px_#15803d]">
              <div className="w-12 h-12 bg-emerald-500 text-white flex items-center justify-center font-black rounded-full text-2xl border-2 border-slate-900 animate-bounce">
                郭
              </div>
              <div className="text-left text-slate-800">
                <p className="text-xl font-extrabold">主讲人：郭泽</p>
                <p className="text-xs font-bold text-slate-500">{currentSlide.content}</p>
              </div>
            </div>
          </div>
        );

      case "map":
        return (
          <div className="py-6 px-10 h-full flex flex-col justify-center">
            <div className="text-center mb-8">
              <span className="bg-yellow-300 text-slate-900 font-extrabold border-2 border-slate-900 px-4 py-1 rounded-full text-sm">COURSE CURRICULUM</span>
              <h2 className="text-4xl font-black text-slate-900 mt-2">吉他动漫世界的4大核心试炼</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { id: 3, label: "01 / STAGE", title: "听觉审美", desc: "辨析钢弦自然色泽", color: "bg-blue-100 border-blue-400 text-blue-900" },
                { id: 6, label: "02 / STAGE", title: "指法密码", desc: "识破复杂的六线乐谱", color: "bg-emerald-100 border-emerald-400 text-emerald-900" },
                { id: 14, label: "03 / STAGE", title: "人机交互", desc: "召唤大咖豆包在线点评", color: "bg-amber-100 border-amber-400 text-amber-900" },
                { id: 17, label: "04 / STAGE", title: "真琴破冰", desc: "挑战指尖物理触痛", color: "bg-red-100 border-red-400 text-red-900" },
              ].map((stage, idx) => (
                <div 
                  key={stage.id} 
                  onClick={() => setCurrentIdx(stage.id - 1)}
                  className={`manga-card cursor-pointer p-6 border-4 border-slate-900 rounded-xl transition duration-150 transform hover:scale-105 ${stage.color} flex flex-col justify-between`}
                  style={{ boxShadow: "6px 6px 0px #1e1b4b" }}
                >
                  <div>
                    <span className="text-xs font-black tracking-widest">{stage.label}</span>
                    <h4 className="text-2xl font-black mt-1">{stage.title}</h4>
                    <p className="text-sm mt-2 opacity-80">{stage.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between text-xs font-black">
                    <span>进入第 {idx + 1} 关</span>
                    <Compass className="w-5 h-5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "section":
        return (
          <div className="flex flex-col items-center justify-center text-center py-16 h-full relative">
            <span className="text-2xl font-black bg-red-400 text-slate-950 border-4 border-slate-900 px-6 py-2 rounded-full transform -rotate-1 shadow-[4px_4px_0_#000]">
              {currentSlide.badge}
            </span>
            <h2 className="text-65xl md:text-7xl font-extrabold mt-10 mb-4 text-slate-900 tracking-tight">
              {currentSlide.title}
            </h2>
            <p className="text-2xl font-bold text-slate-600 mt-2 max-w-2xl px-4">
              {currentSlide.subtitle}
            </p>
            <div className="mt-12 text-slate-400 font-black text-sm tracking-widest uppercase animate-pulse">
              -- 按键盘 [空格键] 或 [右箭头] 进入核心试炼 --
            </div>
          </div>
        );

      case "exercise":
        if (currentSlide.id === 4) {
          // Sound matching layout
          return (
            <div className="py-6 px-10 flex flex-col justify-center h-full">
              <h2 className="text-3xl font-black text-slate-900 text-center mb-6">{currentSlide.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
                {/* Visual plucks */}
                <div className="space-y-4">
                  <p className="font-extrabold text-slate-700 bg-white px-3 py-1 border-2 border-slate-900 inline-block rounded">音色测试源</p>
                  {[
                    { id: "A", name: "🔊 音色 A (温柔层叠极具质感)", type: "分解" },
                    { id: "B", name: "🔊 音色 B (六根弦瞬间齐鸣)", type: "柱式" },
                    { id: "C", name: "🔊 音色 C (金属拨片颗粒感明显)", type: "拨片" },
                    { id: "D", name: "🔊 音色 D (温暖血肉物理摩擦)", type: "扫弦" }
                  ].map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => playMatchingFreq(item.type)}
                      className="manga-card flex justify-between items-center p-4 bg-white border-3 border-slate-900 rounded-lg cursor-pointer hover:bg-yellow-50"
                    >
                      <span className="font-extrabold text-lg text-slate-800">{item.name}</span>
                      <Play className="w-5 h-5 text-indigo-600 fill-indigo-600 animate-pulse" />
                    </div>
                  ))}
                </div>

                {/* Matchings output */}
                <div className="bg-yellow-100/70 border-4 border-dashed border-slate-900 p-6 rounded-xl flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-bold mb-4 text-emerald-800">技巧卡关联答案:</h4>
                    <p className="text-sm font-semibold text-slate-600 mb-4 leading-relaxed">每一个音响分别对应一种弹奏技巧，课本知识结合：让你的耳朵成为大师级别监视器！</p>
                    
                    <div className="space-y-3 font-extrabold">
                      <div className="flex justify-between items-center bg-white p-2 border-2 border-slate-900 rounded">
                        <span>温柔分解 匹配</span>
                        <span className="bg-emerald-400 text-slate-950 px-2 py-0.5 rounded text-sm">音色 A (右手手指分解)</span>
                      </div>
                      <div className="flex justify-between items-center bg-white p-2 border-2 border-slate-900 rounded">
                        <span>音色齐鸣 匹配</span>
                        <span className="bg-blue-400 text-slate-950 px-2 py-0.5 rounded text-sm">音色 B (柱式和弦拨弦)</span>
                      </div>
                      <div className="flex justify-between items-center bg-white p-2 border-2 border-slate-900 rounded">
                        <span>金属颗粒 匹配</span>
                        <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded text-sm">音色 C (赛璐珞拨片拨动)</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-emerald-500 border-2 border-slate-900 p-3 rounded text-center text-white text-lg font-black shadow-[4px_4px_0_#000]">
                    🎉 本小节双师点评：恭喜点亮黄金听力雷达！
                  </div>
                </div>
              </div>
            </div>
          );
        }

        if (currentSlide.id === 10) {
          // Six String details EADGBE
          return (
            <div className="py-6 px-10 flex flex-col justify-center h-full">
              <h2 className="text-3xl font-black text-slate-900 text-center mb-4">{currentSlide.title}</h2>
              <p className="text-center font-bold text-gray-600 mb-8 max-w-2xl mx-auto">琴手第一要务：分清六根不同的琴弦！点击下方音弦音标，拨响美妙纯净的声音，观察调弦仪表！</p>
              
              <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto w-full">
                {[
                  { stringIdx: 0, label: "6 弦 (最粗)", note: "E2", freq: "82.4 Hz", color: "bg-red-200" },
                  { stringIdx: 1, label: "5 弦", note: "A2", freq: "110.0 Hz", color: "bg-orange-200" },
                  { stringIdx: 2, label: "4 弦", note: "D3", freq: "146.8 Hz", color: "bg-yellow-200" },
                  { stringIdx: 3, label: "3 弦", note: "G3", freq: "196.0 Hz", color: "bg-green-200" },
                  { stringIdx: 4, label: "2 弦", note: "B3", freq: "246.9 Hz", color: "bg-blue-200" },
                  { stringIdx: 5, label: "1 弦 (最细)", note: "E4", freq: "329.6 Hz", color: "bg-purple-200" }
                ].map((item) => (
                  <button 
                    key={item.stringIdx}
                    onClick={() => synth.playFret(item.stringIdx, 0)}
                    className={`manga-card ${item.color} p-6 w-36 h-48 flex flex-col justify-between items-center text-slate-900 border-3 border-slate-900 rounded-xl hover:scale-105 active:scale-95`}
                    style={{ boxShadow: "6px 6px 0px #1e1b4b" }}
                  >
                    <span className="text-xs font-black tracking-wider">{item.label}</span>
                    <span className="text-5xl font-black">{item.note}</span>
                    <span className="text-xs font-bold bg-white text-slate-800 px-2 py-0.5 rounded-full border border-slate-900 font-mono">{item.freq}</span>
                  </button>
                ))}
              </div>
              <p className="text-center font-mono mt-8 font-black text-amber-600">💡 妙招秘诀：空弦音阶的口诀是从低到高“E-A-D-G-B-E”！</p>
            </div>
          );
        }

        if (currentSlide.id === 13) {
          // Right Hand split / sweeps
          return (
            <div className="py-6 px-10 flex flex-col justify-center h-full">
              <h2 className="text-3xl font-black text-slate-900 text-center mb-6">{currentSlide.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
                <div className="manga-card p-6 bg-rose-50 border-3 border-slate-900 rounded-xl">
                  <h3 className="text-2xl font-black text-rose-700 flex items-center gap-2 mb-4">
                    <Music className="w-6 h-6" /> 分解和弦练习 (p-i-m-a-m-i)
                  </h3>
                  <p className="font-extrabold text-slate-600 text-base mb-6">顺次拨动琴弦：大拇指(p)按响根音低音弦，食指(i)3弦，中指(m)2弦，无名指(a)1弦。感受流水般的涟漪。</p>
                  
                  <div className="six-line-tab bg-white border-2 border-slate-900 rounded p-4 font-bold text-slate-800 text-center mb-6">
                    e|---------0---------|<br />
                    B|------1-----1------|<br />
                    G|----2---------2----|<br />
                    D|--3-------------3--|<br />
                  </div>

                  <button 
                    onClick={() => {
                      synth.playFret(2, 3, 0); // 4弦3品
                      synth.playFret(3, 2, 0.2); // 3弦2品
                      synth.playFret(4, 1, 0.4); // 2弦1品
                      synth.playFret(5, 0, 0.6); // 1弦空弦
                      synth.playFret(4, 1, 0.8); // 2弦1品
                      synth.playFret(3, 2, 1.0); // 3弦2品
                      synth.playFret(2, 3, 1.2); // 4弦3品
                    }}
                    className="btn-anime w-full justify-center text-lg"
                  >
                    🔊 顺口哼唱分解演练 (p-i-m-a-m-i)
                  </button>
                </div>

                <div className="manga-card p-6 bg-indigo-50 border-3 border-slate-900 rounded-xl">
                  <h3 className="text-2xl font-black text-indigo-700 flex items-center gap-2 mb-4">
                    <Sparkles className="w-6 h-6" /> 活力自由扫弦练习 (Down & Up)
                  </h3>
                  <p className="font-extrabold text-slate-600 text-base mb-6">通过大拇指指腹或者食指指甲背向下扫出清脆和弦。保持手腕松弛有弹性，像甩开手上的水珠！</p>

                  <div className="six-line-tab bg-white border-2 border-slate-900 rounded p-4 font-bold text-slate-800 text-center mb-6">
                    e|--3---3---3-3-3--|<br />
                    B|--0---0---0-0-0--|<br />
                    G|--0---0---0-0-0--|<br />
                    D|--0---0---0-0-0--|<br />
                    A|--2---2---2-2-2--|<br />
                    E|--3---3---3-3-3--|<br />
                    <span className="text-indigo-600">   ↓   ↓   ↓ ↑ ↓   </span>
                  </div>

                  <button 
                    onClick={() => {
                      synth.strumChord([3, 2, 0, 0, 0, 3], 0.1);
                      setTimeout(() => synth.strumChord([3, 2, 0, 0, 0, 3], 0.1), 300);
                      setTimeout(() => synth.strumChord([3, 2, 0, 0, 0, 3], 0.05), 600);
                    }}
                    className="btn-anime w-full bg-indigo-400 justify-center text-lg text-slate-950"
                  >
                    💥 强力扫动和弦练习 (↓  ↓  ↓ ↑)
                  </button>
                </div>
              </div>
            </div>
          );
        }

        if (currentSlide.id === 19) {
          // Play classic Bee song
          return (
            <div className="py-6 px-10 flex flex-col justify-center h-full">
              <h2 className="text-3xl font-black text-slate-900 text-center mb-4">{currentSlide.title}</h2>
              <div className="max-w-4xl mx-auto w-full bg-white border-4 border-slate-900 rounded-xl p-8 relative">
                <div className="absolute top-4 right-4 bg-yellow-400 px-3 py-1 font-black text-sm border-2 border-slate-900 transform rotate-3">
                  经典简易新手热身曲《小蜜蜂》
                </div>
                
                <p className="font-bold text-slate-600 mb-6 text-center text-lg">尝试点击下方谱音方块，唱响音高并亲手弹奏出来！</p>
                
                <div className="grid grid-cols-4 md:grid-cols-8 gap-4 text-center my-6">
                  {[
                    { note: "G5", fret: 5, str: 2, num: "5", text: "Sol" },
                    { note: "E3", fret: 3, str: 3, num: "3", text: "Mi" },
                    { note: "E3", fret: 3, str: 3, num: "3", text: "Mi" },
                    { note: "Hold", fret: -1, str: -1, num: "-", text: "(延长)" },
                    { note: "F4", fret: 4, str: 2, num: "4", text: "Fa" },
                    { note: "D2", fret: 2, str: 3, num: "2", text: "Re" },
                    { note: "D2", fret: 2, str: 3, num: "2", text: "Re" },
                    { note: "Hold", fret: -1, str: -1, num: "-", text: "(延长)" },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (item.fret !== -1) {
                          synth.playFret(item.str, item.fret);
                        }
                      }}
                      className={`manga-card p-4 border-3 border-slate-900 rounded-xl flex flex-col items-center justify-center ${
                        item.fret === -1 ? "bg-stone-100" : "bg-amber-100 hover:bg-yellow-300"
                      }`}
                    >
                      <span className="text-2xl font-black">{item.num}</span>
                      <span className="text-xs font-extrabold text-amber-800">{item.text}</span>
                    </button>
                  ))}
                </div>

                <div className="bg-emerald-50 border-3 border-slate-900 rounded p-4 font-extrabold text-emerald-800 text-center text-sm md:text-base leading-relaxed">
                  🐝 小常识：左手用中指(2指)按压4弦第2格发出Re音，用无名指(3指)按压4弦第3格发出Mi音，左手食指按压第1品格！手指直立，立住第一关节！
                </div>
              </div>
            </div>
          );
        }
        return null;

      case "concept":
        // Word cloud dictionary layout
        return (
          <div className="py-6 px-10 flex flex-col justify-center h-full">
            <h2 className="text-3xl font-black text-slate-900 text-center mb-2">{currentSlide.title}</h2>
            <p className="text-center font-bold text-gray-800 mb-6">点击任意吉他神妙黑话词汇，下方魔盒将吐露出其中奥秘</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
              {/* Words Panel */}
              <div className="flex flex-wrap gap-3 p-4 bg-white border-4 border-slate-900 rounded-xl justify-center items-center shadow-[6px_6px_0_#000]">
                {Object.keys(WORD_DICTIONARY).map((word) => (
                  <button 
                    key={word}
                    onClick={() => {
                      setActiveWord(word);
                      synth.playFrequency(246.94 * Math.pow(2, 4/12), 0); // chime音
                    }}
                    className={`px-4 py-2 text-lg font-black rounded-full border-3 border-slate-900 transition duration-150 ${
                      activeWord === word 
                        ? "bg-yellow-400 text-slate-950 scale-105" 
                        : "bg-purple-100/50 hover:bg-purple-100"
                    }`}
                  >
                    🎸 {word}
                  </button>
                ))}
              </div>

              {/* Explainer box */}
              <div className="manga-card p-6 bg-yellow-100 text-slate-900 border-4 border-slate-900 rounded-xl relative flex flex-col justify-between">
                <div className="manga-title-badge bg-rose-400 text-xs py-1 px-3">百科解析</div>
                <div className="mt-4">
                  <h3 className="text-3xl font-black text-red-600 mb-3"># {activeWord}</h3>
                  <p className="text-lg font-bold leading-relaxed">{WORD_DICTIONARY[activeWord]}</p>
                </div>
                <div className="mt-4 border-t-2 border-dashed border-red-400 pt-3 text-xs font-mono font-bold text-slate-500">
                  郭泽老师寄语：懂行话的琴友才是真正的大侠！
                </div>
              </div>
            </div>
          </div>
        );

      case "chords":
        // Zhou Jielun Rainbow Chords Tab Player
        return (
          <div className="py-6 px-10 flex flex-col justify-center h-full">
            <h2 className="text-4xl font-black text-slate-900 text-center mb-2">{currentSlide.title}</h2>
            <p className="text-center font-bold text-slate-600 mb-6">周杰伦经典《彩虹》右手分解前奏！点击播放自动弹响！</p>

            <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">
              <div className="manga-card p-6 bg-slate-900 text-green-400 border-4 border-slate-900 rounded-xl font-mono text-base md:text-lg leading-relaxed relative">
                <div className="absolute top-4 right-4 flex gap-2">
                  {[0, 1, 2, 3].map((idx) => (
                    <span 
                      key={idx} 
                      className={`w-3 h-3 rounded-full border border-slate-700 ${
                        rainbowActiveIndex === idx ? "bg-red-500 shadow-md scale-125" : "bg-slate-700"
                      }`}
                    />
                  ))}
                </div>
                
                {/* Visual scrolling highlighting lines */}
                <span className="text-stone-400 text-sm font-bold block mb-4">🎵 周氏前奏 6-Lines Tablature</span>
                <span className="block text-amber-300 font-extrabold text-sm mb-2">
                  和弦进行：[C 和弦] ➔ [Dm7 和弦] ➔ [C/E 和弦] ➔ [Dm7 和弦]
                </span>
                
                <div className="overflow-x-auto whitespace-pre p-2 bg-slate-950 rounded">
                  {`  C        Dm7      C/E      Dm7
e|--------|--------|--------|--------|
B|--1---1-|--1---1-|--1---1-|--1---1-|
G|----0---|----2---|----0---|----2---|
D|--------|0-------|2-------|0-------|
A|3-------|--------|--------|--------|
E|--------|--------|--------|--------|`}
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button 
                  onClick={playRainbowMusic}
                  className={`btn-anime ${isPlayingRainbow ? "bg-rose-500 text-white" : "bg-emerald-400"}`}
                >
                  {isPlayingRainbow ? <Square className="w-6 h-6 mr-1 fill-white" /> : <Play className="w-6 h-6 mr-1 fill-slate-950" />}
                  {isPlayingRainbow ? "停止自动演奏" : "开始旋律试听 🎧"}
                </button>
                <div className="flex items-center text-sm font-bold text-slate-500">
                  🎸 双师伴奏：支持实时品格自动高亮映射
                </div>
              </div>
            </div>
          </div>
        );

      case "anatomy":
        // Interactive Diagrams explaining mapping rules
        return (
          <div className="py-6 px-10 flex flex-col justify-center h-full">
            <h2 className="text-3xl font-black text-slate-900 text-center mb-6">{currentSlide.title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full items-center">
              <div className="bg-white border-4 border-slate-900 p-6 rounded-xl shadow-[4px_4px_0_#000]">
                <p className="text-lg font-bold text-slate-800 leading-relaxed mb-4">{currentSlide.subtitle}</p>
                
                {currentSlide.id === 8 ? (
                  <div className="space-y-4">
                    <span className="text-sm font-black bg-pink-100 text-pink-700 px-3 py-1 rounded inline-block">1. 翻转世界</span>
                    <p className="text-base font-semibold text-slate-600">我们在看吉他时，最细的弦在低头时位于最下方；而在纸面乐谱上，因为人体视觉反转习惯，最细的弦（第1弦）被画在最顶部线！</p>
                    <span className="text-sm font-black bg-indigo-100 text-indigo-700 px-3 py-1 rounded inline-block">2. 空中鸟瞰</span>
                    <p className="text-base font-semibold text-slate-600">把六线谱看作是将吉他平躺置放在桌面上，你从正上方鸟瞰时的投影。以此瞬间掌握空间对应关系！</p>
                  </div>
                ) : currentSlide.id === 9 ? (
                  <div className="space-y-4">
                    <span className="text-sm font-black bg-amber-100 text-amber-700 px-3 py-1 rounded inline-block">关于“品格”</span>
                    <p className="text-base font-semibold text-slate-600">金属细品丝卡嵌的那一格叫‘一品’，依次往音孔数是二品、三品、四品。品格越高，音阶震动频率越高，声音越亮！</p>
                    <span className="text-sm font-black bg-red-100 text-red-700 px-3 py-1 rounded inline-block">极秘“0”标志</span>
                    <p className="text-base font-semibold text-slate-600">乐谱线上标写着“0”说明这个音是空弦音。左手可以完全离开指板摸鱼，只要右手顺势拨出音符既可！完美！</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <span className="text-sm font-black bg-emerald-100 text-emerald-700 px-3 py-1 rounded inline-block">手指标号</span>
                    <p className="text-base font-semibold text-slate-600">为了防止左手手指打架，古典及民谣吉他使用简单的 1, 2, 3, 4 代指数码。食指就是1，以此类推！</p>
                  </div>
                )}
              </div>

              {/* High Visual representation mockup */}
              <div className="manga-card p-6 bg-slate-900 border-4 border-slate-900 rounded-xl flex flex-col justify-center items-center relative min-h-[300px]">
                {currentSlide.id === 8 ? (
                  <div className="w-full text-center">
                    <span className="text-xs font-mono text-cyan-400 font-bold block mb-4">吉他物理与简易谱对照</span>
                    <div className="w-11/12 h-20 border-2 border-cyan-500 rounded flex flex-col justify-around bg-slate-950 p-2 mx-auto">
                      <div className="h-0.5 bg-cyan-700 w-full relative"><span className="absolute -top-3 text-[10px] text-cyan-400 font-bold right-2">1 弦最细 (高音 e)</span></div>
                      <div className="h-0.5 bg-cyan-800 w-full"></div>
                      <div className="h-0.5 bg-cyan-950 w-full relative"><span className="absolute -top-3 text-[10px] text-cyan-400 font-bold right-2">6 弦最粗 (低音 E)</span></div>
                    </div>
                    <div className="mt-8 text-white font-black text-lg bg-orange-500 border-2 border-slate-900 rounded px-4 py-2 inline-block">
                      反直觉？多弹弹就会内化！
                    </div>
                  </div>
                ) : (
                  <div className="w-full text-center text-white">
                    <Smile className="w-16 h-16 text-yellow-300 mx-auto mb-4 animate-bounce" />
                    <h3 className="text-2xl font-black mb-2">指法与品格映射</h3>
                    <p className="text-sm text-slate-400 leading-relaxed font-bold">
                      {currentSlide.id === 11 ? "食指(1) ➔ 品(一)\n中指(2) ➔ 品(二)\n无名指(3) ➔ 品(三)" : "拇指(p)主攻低音弦 (6,5,4弦)\n食指(i)、中指(m)、无名指(a)主攻高音弦 (3,2,1弦)"}
                    </p>
                    <button 
                      onClick={() => {
                        // Play high pitch string sound or low string sound
                        if (currentSlide.id === 11) {
                          synth.playFret(4, 1);
                        } else {
                          synth.playFret(1, 0); // Open low string
                          setTimeout(() => synth.playFret(5, 0), 150); // Open high string
                        }
                      }}
                      className="btn-anime mt-4 scale-90"
                    >
                      🔊 拨弦校音 ♫
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case "interactive-doubao":
        // Speaking Doubao simulated assistant inside Slide
        return (
          <div className="py-6 px-10 flex flex-col justify-center h-full">
            <h2 className="text-3xl font-black text-slate-900 text-center mb-2">{currentSlide.title}</h2>
            <p className="text-center font-bold text-gray-600 mb-6">{currentSlide.subtitle}</p>

            <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-8 rounded-xl border-4 border-slate-900 shadow-[6px_6px_0_#1e1b4b]">
              <div className="space-y-4">
                <span className="bg-rose-500 border-2 border-slate-900 text-white font-extrabold px-3 py-1 text-xs rounded-full">提问大纲卡</span>
                <div className="bg-stone-50 border-3 border-slate-900 p-4 rounded-lg font-bold text-slate-800 text-base leading-relaxed">
                  {currentSlide.id === 15 ? (
                    <span>“右手弹出来的声音总是干瘪不温暖，像是塑料碰撞声，怎么纠正呢？什么是靠弦和勾弦法？”</span>
                  ) : (
                    <span>“左手在按吉他格子的时候，偶尔会发出很大的‘滋滋’破音或者完全发不响，怎么破？”</span>
                  )}
                </div>
                
                <button 
                  onClick={() => {
                    const textToSpeak = currentSlide.id === 15 
                      ? "哈啰！右手拨弦的关键在于，手指大关节要主动发力，而不是僵硬晃动手腕哦！轻轻用指肉滑过，顺势靠在下一根弦。这就是‘靠弦奏法’，能发出像大提琴般饱满宏亮的治愈色泽！快试试！"
                      : "警告！左手手指的第一个关节必须呈90度垂直站立起来，用硬硬的指尖垂直用力按弦！千万不能用软乎乎的指腹大面积平躺贴在线上。不然就会挡到隔壁弦发出‘滋’的声音！这是新手最易踩的坑哦！";
                    speakAsDoubao(textToSpeak);
                  }}
                  className={`btn-anime w-full justify-center ${isSpeaking ? "bg-amber-400" : "bg-cyan-400"}`}
                >
                  <Cpu className="w-5 h-5 mr-1 animate-spin" />
                  {isSpeaking ? "豆包正在倾情解惑中..." : "👉 听豆包语音回答 (TTS)"}
                </button>
              </div>

              {/* Simulated 3D robotic face controlled by speaker state */}
              <div className="flex flex-col items-center justify-center p-6 bg-slate-950 rounded-xl border-3 border-slate-900 relative overflow-hidden min-h-[300px]">
                {/* Speech bubbles */}
                <AnimatePresence>
                  {isSpeaking && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.5, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.5, y: 20 }}
                      className="absolute top-2 left-2 right-2 bg-yellow-400 text-slate-950 font-black p-3 rounded-lg border-2 border-slate-950 text-xs text-left z-20 shadow-md max-h-[140px] overflow-y-auto"
                    >
                      <Smile className="w-4 h-4 inline mr-1 text-rose-600 animate-spin" />
                      {spokenText}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Simulated Anime Robot Face */}
                <div className={`scene-3d ${isSpeaking ? "scale-95" : ""}`}>
                  <div className={`mech-doubao ${isSpeaking ? "is-speaking" : ""}`}>
                    <div className="mech-ear ear-left"></div>
                    <div className="mech-ear ear-right"></div>
                    <div className="mech-head">
                      <div className="mech-face">
                        <div className="mech-eye bg-slate-900"></div>
                        <div className="mech-eye bg-slate-900"></div>
                      </div>
                      <div className={`mech-mouth ${isSpeaking ? "h-6 bg-red-500 rounded-full animate-ping" : "h-3"}`}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "comparison":
        // Sore digits comparison stage 4
        return (
          <div className="py-6 px-10 flex flex-col justify-center h-full">
            <h2 className="text-3xl font-black text-slate-900 text-center mb-6">{currentSlide.title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
              <div className="manga-card p-6 bg-pink-105 bg-rose-50 border-4 border-slate-900 rounded-xl">
                <span className="bg-red-500 border border-slate-900 text-white font-extrabold px-3 py-1 rounded text-xs">新手关卡痛感</span>
                <h3 className="text-2xl font-black text-rose-700 mt-3 mb-2">指腹起红、压出深痕</h3>
                <p className="text-base font-semibold text-slate-700 leading-relaxed">
                  物理按弦的前两周，手指娇嫩的皮肤会被高张力的金属琴弦压出红印甚至是凹槽，按起来有不可避免的灼烧辣痛感。这是极其正常的生理代偿！
                </p>
                <div className="mt-8 bg-amber-200 text-amber-950 font-black px-4 py-2 text-sm border-2 border-slate-900 rounded">
                  💡 破解应对：每次练习不要超过20分钟。一旦感到疼痛就停下来休息半天，让指尖回血恢复！
                </div>
              </div>

              <div className="manga-card p-6 bg-emerald-50 border-4 border-slate-900 rounded-xl">
                <span className="bg-emerald-500 border border-slate-900 text-white font-extrabold px-3 py-1 rounded text-xs">羽化登仙金徽章</span>
                <h3 className="text-2xl font-black text-emerald-700 mt-3 mb-2">荣誉老茧形成的秘密</h3>
                <p className="text-base font-semibold text-slate-700 leading-relaxed">
                  经过多次“起红 - 恢复 - 起红”的水合角质代偿，指头内部纤维层会逐渐硬化形成死皮老茧。恭喜你！老茧会让按弦疼痛感瞬间锐减 95％，从此解锁大横按大招！
                </p>
                <div className="mt-8 bg-emerald-400 text-slate-950 font-black px-4 py-2 text-sm border-2 border-slate-900 rounded">
                  🏆 大师评语：历经茧子磨砺的大手，终能弹响最优雅的颂歌！
                </div>
              </div>
            </div>
          </div>
        );

      case "summary":
        return (
          <div className="py-6 px-10 flex flex-col justify-center text-center h-full">
            <div className="max-w-3xl mx-auto w-full bg-white border-4 border-slate-900 p-8 rounded-2xl relative shadow-[10px_10px_0_#1e1b4b]">
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-yellow-400 border-4 border-slate-900 px-10 py-3 text-3xl font-black rounded-lg shadow-md rotate-1">
                STAGE CLEAR! 🏆
              </div>

              <h2 className="text-4xl md:text-5xl font-black text-rose-600 mt-8 mb-4 tracking-tight">
                {currentSlide.title}
              </h2>
              <p className="text-lg font-extrabold text-slate-500 mb-8">{currentSlide.subtitle}</p>

              <div className="text-left bg-emerald-50 border-3 border-emerald-500 p-6 rounded-xl font-extrabold text-slate-700 space-y-3">
                <p className="text-emerald-700 text-2xl font-black mb-4">🏆 本节课成就点：</p>
                <div className="flex items-center gap-2 text-lg">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <span>黄金猎耳：能够快速辨析手指分解、柱式弹拨与扫弦。</span>
                </div>
                <div className="flex items-center gap-2 text-lg">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <span>密码破译：解构周深彩虹前奏，识读一至六弦与按格代号。</span>
                </div>
                <div className="flex items-center gap-2 text-lg">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <span>机智站立：在机甲豆包助教指导下破解了手指发闷杂音大坑。</span>
                </div>
                <div className="flex items-center gap-2 text-lg">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <span>真琴破冰：勇敢面对磨茧之痛，弹响了《小蜜蜂》金曲！</span>
                </div>
              </div>

              <div className="mt-8 font-black text-xl text-slate-800 bg-amber-100 hover:bg-yellow-200 border-2 border-slate-900 py-3 rounded-full inline-block px-10 transform -rotate-1">
                📅 课后功课：每天跟随智能小程序练习 10 分钟手型基础爬格子！
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-20 font-black text-slate-300">
            和弦乐章正在赶来...
          </div>
        );
    }
  };

  return (
    <div className={`flex flex-col h-full bg-gradient-to-br ${currentSlide.bgColor || "from-pink-100 to-indigo-100"} rounded-2xl border-4 border-slate-900 shadow-[10px_10px_0px_#1e1b4b] overflow-hidden relative`}>
      {/* Anime floating SFX elements */}
      {currentSlide.sfxSymbol && (
        <div 
          style={{ 
            top: currentSlide.sfxPosition?.top || "auto", 
            bottom: currentSlide.sfxPosition?.bottom || "auto", 
            left: currentSlide.sfxPosition?.left || "auto", 
            right: currentSlide.sfxPosition?.right || "auto" 
          }} 
          className="sfx absolute select-none text-red-500 filter drop-shadow animate-bounce font-black"
        >
          {currentSlide.sfxSymbol}
        </div>
      )}

      {/* Slide Upper Ribbon bar */}
      <div className="bg-slate-900 text-white px-6 py-3 flex items-center justify-between border-b-4 border-slate-900 select-none">
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-full bg-red-500"></span>
          <span className="w-3.5 h-3.5 rounded-full bg-yellow-400"></span>
          <span className="w-3.5 h-3.5 rounded-full bg-green-500"></span>
          <span className="font-mono text-xs text-stone-400 ml-2">ROBO-CLASSROOM V2.0 // SLIDE PLAYER</span>
        </div>
        <div className="font-black text-base tracking-widest text-yellow-300">
          郭泽讲堂 · 吉他动漫双师课 (20页精品)
        </div>
        <div className="font-mono text-sm font-bold bg-slate-800 border-2 border-slate-700 px-3 py-0.5 rounded text-indigo-300">
          PAGE {currentIdx + 1} / {SLIDES.length}
        </div>
      </div>

      {/* Slide body with AnimatePresence */}
      <div className="flex-1 p-6 relative overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 80, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -80, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="h-full"
          >
            {renderSlideContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Control Navigation Deck */}
      <div className="bg-slate-900 border-t-4 border-slate-900 p-4 flex flex-col md:flex-row items-center justify-between gap-4 select-none">
        {/* Navigation buttons */}
        <div className="flex items-center gap-3">
          <button 
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className={`btn-anime text-sm py-2 px-4 ${currentIdx === 0 ? "opacity-50 pointer-events-none" : "bg-purple-400 text-slate-950"}`}
          >
            <ChevronLeft className="w-5 h-5" /> 上一页
          </button>
          
          <button 
            onClick={handleNext}
            disabled={currentIdx === SLIDES.length - 1}
            className={`btn-anime text-sm py-2 px-4 ${currentIdx === SLIDES.length - 1 ? "opacity-50 pointer-events-none" : "bg-yellow-400 text-slate-950"}`}
          >
            下一页 <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Thumbnail Indicator */}
        <div className="hidden lg:flex flex-wrap gap-1 max-w-[50%] justify-center">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIdx(idx)}
              className={`w-5 h-5 rounded font-mono text-[9px] flex items-center justify-center font-bold border ${
                currentIdx === idx 
                  ? "bg-amber-400 border-slate-900 text-slate-950 scale-110" 
                  : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        {/* Helper guide */}
        <div className="text-xs text-stone-400 font-extrabold tracking-wider bg-slate-950 px-3 py-1.5 border border-slate-800 rounded flex items-center gap-2">
          <span>⌨️ 支持键盘 &larr; &rarr; 键或 [空格键] 操控播放</span>
        </div>
      </div>
    </div>
  );
}
