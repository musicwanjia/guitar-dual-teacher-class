import React, { useState, useEffect, useRef } from "react";
import { synth } from "./AudioSynth";
import { Chord, Message } from "../types";
import { 
  Send, 
  Mic, 
  HelpCircle, 
  Volume2, 
  Wifi, 
  Radio, 
  Disc, 
  RotateCcw,
  Sparkles,
  Award,
  ChevronDown,
  Cpu
} from "lucide-react";

// Standard Chords configuration
const PRESET_CHORDS: Chord[] = [
  { name: "C", frets: [-1, 3, 2, 0, 1, 0], fingering: ["", "3", "2", "open", "1", "open"], notes: ["Mute", "C", "E", "G", "C", "E"] },
  { name: "G", frets: [3, 2, 0, 0, 0, 3], fingering: ["3", "2", "open", "open", "open", "4"], notes: ["G", "B", "D", "G", "B", "G"] },
  { name: "Am", frets: [-1, 0, 2, 2, 1, 0], fingering: ["", "open", "2", "3", "1", "open"], notes: ["Mute", "A", "E", "A", "C", "E"] },
  { name: "Em", frets: [0, 2, 2, 0, 0, 0], fingering: ["open", "2", "3", "open", "open", "open"], notes: ["E", "B", "E", "G", "B", "E"] },
  { name: "F (大横按)", frets: [1, 3, 3, 2, 1, 1], fingering: ["1", "3", "4", "2", "1", "1"], notes: ["F", "C", "F", "A", "C", "F"] },
  { name: "D", frets: [-1, -1, 0, 2, 3, 2], fingering: ["", "", "open", "1", "3", "2"], notes: ["Mute", "Mute", "D", "A", "D", "F#"] },
  { name: "Dm", frets: [-1, -1, 0, 2, 3, 1], fingering: ["", "", "open", "2", "3", "1"], notes: ["Mute", "Mute", "D", "A", "D", "F"] }
];

// Target frequencies for 6 strings
const TUNING_TARGETS = [
  { note: "E2", freq: 82.41, label: "6弦" },
  { note: "A2", freq: 110.00, label: "5弦" },
  { note: "D3", freq: 146.83, label: "4弦" },
  { note: "G3", freq: 196.00, label: "3弦" },
  { note: "B3", freq: 246.94, label: "2弦" },
  { note: "E4", freq: 329.63, label: "1弦" }
];

export default function MiniProgram() {
  const [activeTab, setActiveTab] = useState<"fingerboard" | "tuner" | "asst">("fingerboard");
  
  // Fingerboard state
  const [selectedChord, setSelectedChord] = useState<Chord | null>(PRESET_CHORDS[0]);
  const [customFingering, setCustomFingering] = useState<number[]>([-1, 3, 2, 0, 1, 0]); // defaults to C chord

  // Tuner state
  const [tunerStarted, setTunerStarted] = useState(false);
  const [currentFreq, setCurrentFreq] = useState<number | null>(null);
  const [detectedNote, setDetectedNote] = useState<string>("");
  const [pitchOffset, setPitchOffset] = useState<number>(0); // -50 to +50 cents
  const [selectedTunerString, setSelectedTunerString] = useState<number>(0); // manual check
  const [microphoneError, setMicrophoneError] = useState<string | null>(null);

  // Chat State
  const [chatMessages, setChatMessages] = useState<Message[]>([
    { 
      role: "assistant", 
      text: "🤖 哟吼！郭师门下吉他小将！我是双师课常驻机甲助教豆包！不管是按弦手指酸、六线谱看不懂，还是想抓最新节奏，尽管和我说，我将爆满充能解答！🎸✨", 
      timestamp: "03:13" 
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  // Refs for Mic processing
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom on chats
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Clean tuner when tab changes
  useEffect(() => {
    if (activeTab !== "tuner") {
      stopTuner();
    }
  }, [activeTab]);

  // Strum Chord Sound
  const strumCurrentChord = () => {
    if (selectedChord) {
      synth.strumChord(selectedChord.frets, 0.2);
    } else {
      synth.strumChord(customFingering, 0.25);
    }
  };

  // Play a single string on the interactive virtual finger board
  const pluckString = (strIdx: number) => {
    const f = selectedChord ? selectedChord.frets[strIdx] : customFingering[strIdx];
    if (f !== -1) {
      synth.playFret(strIdx, f);
    } else {
      // If muted, pluck with open string as playability fallback
      synth.playFret(strIdx, 0);
    }
  };

  // Select Preset Chord
  const handleSelectChord = (chord: Chord) => {
    setSelectedChord(chord);
    setCustomFingering([...chord.frets]);
    // Strum chord automatically
    synth.strumChord(chord.frets, 0.2);
  };

  // Toggle Custom Fret
  const handleFretTap = (strIdx: number, fretIdx: number) => {
    setSelectedChord(null); // break preset
    const newFingers = [...customFingering];
    if (newFingers[strIdx] === fretIdx) {
      newFingers[strIdx] = -1; // mute
    } else {
      newFingers[strIdx] = fretIdx; // press fret
      synth.playFret(strIdx, fretIdx);
    }
    setCustomFingering(newFingers);
  };

  // TUNER CORE PITCH DETECTION (Auto-correlation)
  const startTuner = async () => {
    try {
      this; // avoid strict-mode warnings
    } catch(e) {}
    
    setMicrophoneError(null);
    try {
      // Get audio stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      micStreamRef.current = stream;

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      analyserRef.current = analyser;

      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);
      sourceRef.current = source;

      setTunerStarted(true);
      runTunerLoop();
    } catch (err: any) {
      console.error("Microphone Access Error:", err);
      setMicrophoneError("无法访问麦克风。请检查并允许浏览器授权麦克风硬件权限！");
    }
  };

  const stopTuner = () => {
    setTunerStarted(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach(track => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    setCurrentFreq(null);
    setDetectedNote("");
    setPitchOffset(0);
  };

  // Auto-correlation Algorithm for Pitch Detection
  const runTunerLoop = () => {
    if (!analyserRef.current || !tunerStarted) return;
    const analyser = analyserRef.current;
    const sampleRate = audioContextRef.current?.sampleRate || 44100;
    const bufferLength = analyser.fftSize;
    const dataArray = new Float32Array(bufferLength);

    const checkPitch = () => {
      if (!tunerStarted) return;
      analyser.getFloatTimeDomainData(dataArray);

      // Audio volume threshold check to filter background static
      let rms = 0;
      for (let i = 0; i < dataArray.length; i++) {
        rms += dataArray[i] * dataArray[i];
      }
      rms = Math.sqrt(rms / dataArray.length);
      if (rms < 0.005) {
        // Too quiet
        setCurrentFreq(null);
        setDetectedNote("");
        setPitchOffset(0);
        animationFrameRef.current = requestAnimationFrame(checkPitch);
        return;
      }

      // Autocorrelation formula
      let r1 = 0, r2 = dataArray.length - 1;
      const threshold = 0.9;

      // Find signal bounds
      for (let i = 0; i < dataArray.length / 2; i++) {
        if (Math.abs(dataArray[i]) < threshold) { r1 = i; break; }
      }
      for (let i = dataArray.length - 1; i >= dataArray.length / 2; i--) {
        if (Math.abs(dataArray[i]) < threshold) { r2 = i; break; }
      }

      const signal = dataArray.subarray(r1, r2);
      const correlations = new Float32Array(signal.length);

      for (let lag = 0; lag < signal.length; lag++) {
        let sum = 0;
        for (let i = 0; i < signal.length - lag; i++) {
          sum += signal[i] * signal[i + lag];
        }
        correlations[lag] = sum;
      }

      // Find the first peak
      let peakIdx = -1;
      for (let i = 1; i < correlations.length - 1; i++) {
        if (correlations[i] > correlations[i-1] && correlations[i] > correlations[i+1]) {
          peakIdx = i;
          break;
        }
      }

      if (peakIdx !== -1) {
        const frequency = sampleRate / peakIdx;
        
        // Only focus on standard basic acoustic guitar frequencies (60Hz to 400Hz)
        if (frequency >= 60 && frequency <= 400) {
          setCurrentFreq(Math.round(frequency * 10) / 10);

          // Find closest target string note
          let closestString = TUNING_TARGETS[0];
          let minDiff = Math.abs(frequency - closestString.freq);

          for (const target of TUNING_TARGETS) {
            const diff = Math.abs(frequency - target.freq);
            if (diff < minDiff) {
              minDiff = diff;
              closestString = target;
            }
          }

          setDetectedNote(closestString.note);

          // Calculate offset in Cents
          // formula Cents = 1200 * log2(f / f_target)
          const cents = 1200 * Math.log2(frequency / closestString.freq);
          setPitchOffset(Math.max(-50, Math.min(50, Math.round(cents))));
        }
      }

      animationFrameRef.current = requestAnimationFrame(checkPitch);
    };

    animationFrameRef.current = requestAnimationFrame(checkPitch);
  };

  // Play AI Chat query
  const handleSendChat = async () => {
    if (!inputVal.trim() || chatLoading) return;

    const userMessage: Message = {
      role: "user",
      text: inputVal.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    setInputVal("");
    setChatLoading(true);

    try {
      // Re-map chatMessages log to match standard assistant format for Express server payload
      const historyPayload = chatMessages.slice(-5).map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.text,
          history: historyPayload
        })
      });

      const data = await res.json();
      if (res.ok && data.text) {
        const aiMessage: Message = {
          role: "assistant",
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setChatMessages(prev => [...prev, aiMessage]);
      } else {
        throw new Error(data.error || "获取回复出错");
      }
    } catch (err) {
      console.error("API error:", err);
      // Mock robust response in case of API failure or offline mode
      const mockMsg: Message = {
        role: "assistant",
        text: "🔊 叮！我是豆包，网络有点打滑但别担心！练指头是个长线升级过程，想要弦响有穿透力，记住两点：右手拨弦往后上方轻轻勾画，左手指尖牢牢站立垂直扣板，每天练习10分钟会有神奇改变哟！加油！🔥🎸",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, mockMsg]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[400px] mx-auto bg-slate-900 border-8 border-slate-950 rounded-[48px] shadow-[8px_8px_0_#1e1b4b] overflow-hidden flex flex-col h-[650px] relative">
      {/* Phone status bar */}
      <div className="bg-slate-950 px-6 py-2.5 flex items-center justify-between text-white text-xs select-none">
        <div className="font-bold flex items-center gap-1.5 font-sans">
          <span>03:13</span>
          <Disc className="w-3.5 h-3.5 text-red-500 animate-spin" />
        </div>
        
        {/* Apple Dynamic Island / Notch */}
        <div className="w-20 h-4 bg-black rounded-full absolute left-1/2 transform -translate-x-1/2"></div>
        
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-black tracking-tighter bg-emerald-500 text-slate-950 px-1.5 rounded-full scale-90">小程序 APPID: 990A2046</span>
          <Wifi className="w-3.5 h-3.5 text-emerald-400" />
        </div>
      </div>

      {/* Mini-Program Title Capsule bar */}
      <div className="bg-emerald-500 p-3.5 flex items-center justify-between text-slate-950 border-b-3 border-slate-950 select-none">
        <div className="flex items-center gap-2">
          <div className="bg-slate-950 w-7 h-7 rounded-full flex items-center justify-center text-emerald-500 font-extrabold text-[10px] transform -rotate-12">
            乐
          </div>
          <div>
            <h3 className="font-extrabold text-sm leading-none">乐动指尖 Pocket 吉他</h3>
            <span className="text-[9px] font-black text-emerald-900 opacity-80 uppercase font-serif">Acoustic Smart Companion</span>
          </div>
        </div>

        {/* WeChat capsule buttons mock */}
        <div className="flex items-center gap-1.5 bg-black/15 px-2 py-1 rounded-full border border-black/10">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-950"></div>
          <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-950 flex items-center justify-center text-[8px] font-black">?</div>
        </div>
      </div>

      {/* Mini-Program Body Tab Views */}
      <div className="flex-1 bg-stone-100 p-4 overflow-y-auto font-sans flex flex-col justify-between">
        
        {/* Tab 1: Interactive Finger Trainer */}
        {activeTab === "fingerboard" && (
          <div className="space-y-4">
            <div className="bg-white p-3 border-3 border-slate-950 rounded-2xl shadow-[4px_4px_0_#9ca3af]">
              <span className="text-xs font-black bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">1. 热门和弦速达</span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {PRESET_CHORDS.map((chord) => (
                  <button
                    key={chord.name}
                    onClick={() => handleSelectChord(chord)}
                    className={`px-3 py-1 text-xs font-bold border-2 border-slate-950 rounded-full transition-all ${
                      selectedChord?.name === chord.name
                        ? "bg-emerald-400 text-slate-950 scale-105"
                        : "bg-stone-50 hover:bg-stone-100 text-slate-700"
                    }`}
                  >
                    🎸 {chord.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Fingerboard Board */}
            <div className="bg-amber-900/10 border-3 border-slate-950 rounded-2xl p-3 relative flex flex-col justify-between">
              <div className="flex justify-between items-center text-xs font-extrabold text-amber-900 mb-2">
                <span>品格: 一品 ➔ 五品</span>
                <span className="text-[10px] bg-amber-200 px-1.5 py-0.2 rounded font-mono">
                  {selectedChord ? `和弦: ${selectedChord.name}` : "自订和弦"}
                </span>
              </div>

              {/* Fretboard Matrix */}
              <div className="bg-stone-900 rounded-xl p-2.5 border-2 border-slate-950 space-y-2 relative">
                {/* 6 strings mapping */}
                {Array.from({ length: 6 }).map((_, strIdx) => {
                  const stringNum = 6 - strIdx;
                  const currentPressedFret = customFingering[strIdx];
                  const noteName = selectedChord 
                    ? selectedChord.notes[strIdx] 
                    : (currentPressedFret === -1 ? "Mute" : "Note");

                  return (
                    <div key={strIdx} className="flex items-center relative h-6">
                      
                      {/* String line */}
                      <div 
                        className="absolute left-10 right-2 left-8 bg-slate-400" 
                        style={{ height: `${stringNum * 0.4 + 1.2}px` }}
                      ></div>

                      {/* Note indicator and trigger button */}
                      <button 
                        onClick={() => pluckString(strIdx)}
                        className="w-8 h-5 rounded bg-slate-800 text-[10px] font-black text-amber-200 border border-slate-950 flex items-center justify-center font-mono shrink-0 select-none"
                      >
                        {stringNum}弦
                      </button>

                      <div className="flex-1 flex justify-between pl-4 relative">
                        {/* 5 frets mapping */}
                        {Array.from({ length: 5 }).map((_, fIdx) => {
                          const fret = fIdx + 1;
                          const isPressed = currentPressedFret === fret;

                          return (
                            <div 
                              key={fIdx} 
                              onClick={() => handleFretTap(strIdx, fret)}
                              className="w-7 h-5 flex items-center justify-center cursor-pointer relative"
                            >
                              {/* Fret wire */}
                              <div className="absolute right-0 top-0 bottom-0 w-0.5 bg-yellow-400/50"></div>

                              {/* Finger bubble */}
                              {isPressed && (
                                <div className="w-4 h-4 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-black border border-slate-950 flex items-center justify-center shadow animate-ping" />
                              )}
                              {!isPressed && currentPressedFret === 0 && fIdx === 0 && (
                                <div className="absolute -left-2 text-[9px] font-black text-cyan-400 font-mono">Open</div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Plucking volume symbol */}
                      <div className="text-[10px] font-mono font-bold text-stone-400 pl-2 w-10 text-right">
                        {noteName}
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sweep all strum trigger */}
            <button 
              onClick={strumCurrentChord}
              className="w-full text-center bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-black p-3.5 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0_#1e1b4b] text-base"
            >
              ⚡ 扫响当前和弦 ♫ (Arpeggio)
            </button>
          </div>
        )}

        {/* Tab 2: Intelligent auto tuner */}
        {activeTab === "tuner" && (
          <div className="space-y-4">
            <div className="bg-white p-3 border-3 border-slate-950 rounded-2xl text-center">
              <h4 className="font-black text-slate-800 text-base">智能声学调音器</h4>
              <p className="text-[11px] font-bold text-slate-500">拨响吉他任意单弦，由机甲豆包为您自动测准音高</p>
            </div>

            {/* Gauge Indicator scale dashboard */}
            <div className="bg-slate-900 border-3 border-slate-950 rounded-2xl p-6 text-white text-center relative overflow-hidden flex flex-col justify-between" style={{ minHeight: "180px" }}>
              <div className="absolute top-2 left-2 flex items-center gap-1">
                <span className={`w-2 h-2 rounded-full ${tunerStarted ? "bg-red-500 animate-ping" : "bg-slate-600"}`} />
                <span className="text-[10px] font-mono text-slate-400">REALTIME ANALYSER</span>
              </div>

              {/* Pitch Deviation scale needle meter */}
              <div className="mt-4">
                <div className="text-sm font-mono text-cyan-400 font-black">
                  {currentFreq ? `${currentFreq} Hz` : "--- Hz"}
                </div>
                <div className="text-5xl font-black text-yellow-300 mt-2 font-mono tracking-tight">
                  {detectedNote || "--"}
                </div>
              </div>

              {/* Dynamic needle gauge scale */}
              <div className="my-4 relative">
                <div className="w-full h-1 bg-slate-700 rounded-full relative">
                  {/* Center spot */}
                  <div className="absolute left-1/2 -ml-1 -top-1 w-2 h-3 bg-emerald-400" />
                  
                  {/* Active Needle */}
                  {tunerStarted && currentFreq && (
                    <div 
                      className="absolute w-1 h-6 bg-yellow-400 -top-2.5 transition duration-150"
                      style={{ left: `calc(50% + ${pitchOffset * 0.9}%)` }}
                    />
                  )}
                </div>
                <div className="flex justify-between text-[9px] font-mono text-stone-500 mt-1">
                  <span>太低 (Flat)</span>
                  <span className="text-emerald-400 font-black">完美 (In Tune)</span>
                  <span>太高 (Sharp)</span>
                </div>
              </div>

              {/* Cents offset status line */}
              <div className="text-xs font-bold">
                {tunerStarted && currentFreq ? (
                  pitchOffset === 0 ? (
                    <span className="text-emerald-400 font-black">★ 音准极其完美！</span>
                  ) : pitchOffset < 0 ? (
                    <span className="text-amber-400">紧一点，调紧琴钮 (+{Math.abs(pitchOffset)}音阶)</span>
                  ) : (
                    <span className="text-red-400">松一点，稍稍拧松 (-{pitchOffset}音阶)</span>
                  )
                ) : (
                  <span className="text-stone-400">等待琴弦余音震颤信号...</span>
                )}
              </div>
            </div>

            {/* Error notifications */}
            {microphoneError && (
              <div className="bg-red-100 border-2 border-red-500 p-2 text-[11px] text-red-900 rounded font-bold">
                {microphoneError}
              </div>
            )}

            {/* Tuner Controls */}
            {tunerStarted ? (
              <button
                onClick={stopTuner}
                className="w-full text-center bg-red-400 text-white font-black p-3 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0_#000]"
              >
                ■ 关闭智能捕获
              </button>
            ) : (
              <button
                onClick={startTuner}
                className="w-full text-center bg-cyan-400 text-slate-950 font-black p-3 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0_#000]"
              >
                🎤 启动智能调音
              </button>
            )}

            {/* Manual reference tone play buttons */}
            <div className="bg-stone-50 p-2.5 border-2 border-slate-950 rounded-xl">
              <span className="text-[10px] font-black text-stone-500 block mb-1.5 text-center">按耳校准 (标准音参考)</span>
              <div className="grid grid-cols-6 gap-1">
                {TUNING_TARGETS.map((t, idx) => (
                  <button
                    key={t.note}
                    onClick={() => synth.playFret(idx, 0)}
                    className="bg-white hover:bg-yellow-100 py-1 text-center font-bold text-xs border border-slate-950 rounded font-mono"
                  >
                    {t.note}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: AI Double Teacher Assistant Doubao Chat */}
        {activeTab === "asst" && (
          <div className="flex flex-col h-[400px] justify-between">
            {/* Messages box */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-slate-900 text-xs">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex gap-2 items-start ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center font-black ${
                    msg.role === "user" ? "bg-amber-400 text-slate-900" : "bg-emerald-500 text-white"
                  }`}>
                    {msg.role === "user" ? "我" : "豆"}
                  </div>
                  
                  <div className={`p-2.5 rounded-xl border-2 border-slate-950 max-w-[75%] font-semibold leading-relaxed shadow-sm ${
                    msg.role === "user" ? "bg-amber-100" : "bg-white"
                  }`}>
                    {msg.text}
                    <span className="block text-[9px] text-stone-400 mt-1 font-mono text-right">{msg.timestamp}</span>
                  </div>
                </div>
              ))}
              <div ref={chatBottomRef} />
            </div>

            {/* Input elements */}
            <div className="mt-2 flex gap-1.5 pt-2 border-t border-slate-300">
              <input
                type="text"
                value={inputVal}
                onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="问问豆包：我的手好酸..."
                disabled={chatLoading}
                className="flex-1 bg-white border-2 border-slate-950 px-3 py-2 rounded-xl text-xs font-bold text-slate-800"
              />
              <button
                onClick={handleSendChat}
                disabled={chatLoading}
                className="bg-yellow-400 text-slate-950 px-3 py-2 rounded-xl border-2 border-slate-950 font-bold text-xs shrink-0"
              >
                {chatLoading ? "思考中" : <Send className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Smartphone Bottom App Nav deck */}
      <div className="bg-slate-950 border-t-2 border-slate-900 py-3.5 px-6 flex justify-around select-none">
        {[
          { tab: "fingerboard", label: "模拟品格", icon: <Disc className="w-5 h-5 mx-auto" /> },
          { tab: "tuner", label: "智能校准", icon: <Radio className="w-5 h-5 mx-auto animate-pulse" /> },
          { tab: "asst", label: "机甲豆包", icon: <Cpu className="w-5 h-5 mx-auto" /> }
        ].map(item => (
          <button
            key={item.tab}
            onClick={() => setActiveTab(item.tab as any)}
            className={`flex-1 text-center transition-all ${
              activeTab === item.tab
                ? "text-emerald-400 font-extrabold scale-110"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            {item.icon}
            <span className="text-[10px] uppercase font-black block mt-1 tracking-wider">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
