import React, { useState } from "react";
import { 
  Terminal, 
  Cpu, 
  Share2, 
  Settings, 
  Copy, 
  Check, 
  Monitor, 
  Apple, 
  ExternalLink,
  ChevronRight,
  Download,
  Info
} from "lucide-react";

export default function DesktopExporter() {
  const [copiedText, setCopiedText] = useState("");
  const [activePlatform, setActivePlatform] = useState<"win" | "mac">("win");

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  // 1. Windows App Runner launch script code
  const winScriptCode = `@echo off
title 乐动指尖 & 美美与共 吉他桌面客户端
echo ======================================================
echo  正在启动 乐动指尖 吉他智能动漫双师课 极速桌面应用客户端...
echo  兼容 Windows 10/11 - Windows Computer Version
echo ======================================================
start "" "chrome.exe" --new-window --app="https://ais-pre-hyv4feeacbhjevl47rvzxa-519909971451.us-east1.run.app"
if %errorlevel% neq 0 (
    start "" "msedge.exe" --app="https://ais-pre-hyv4feeacbhjevl47rvzxa-519909971451.us-east1.run.app"
)
exit`;

  // 2. macOS Apple Silicon/Intel App Runner launch code
  const macScriptCode = `#!/bin/bash
# 乐动指尖 & 美美与共 macOS Desktop Bootstrap Launcher
echo "======================================================"
echo " Starting Harmonious Guitar dual-class desktop app..."
echo " Supporting Apple Intel & M1/M2/M3 Apple Silicon Mac Pro"
echo "======================================================"
open -a "Google Chrome" --args --app="https://ais-pre-hyv4feeacbhjevl47rvzxa-519909971451.us-east1.run.app" || open -a "Safari" "https://ais-pre-hyv4feeacbhjevl47rvzxa-519909971451.us-east1.run.app"
`;

  // 3. Electron desktop package boilerplate code
  const electronJson = `{
  "name": "harmonious-guitar-desktop",
  "version": "1.0.0",
  "description": "美美与共 · 乐动指尖 吉他智能动漫双师课多端打包程序",
  "main": "main.js",
  "scripts": {
    "start": "electron .",
    "package-win": "electron-packager . 乐动指尖 --platform=win32 --arch=x64 --out=dist/WindowsApp --overwrite --icon=app.ico",
    "package-mac": "electron-packager . 乐动指尖 --platform=darwin --arch=universal --out=dist/MacApp --overwrite --icon=app.icns"
  },
  "devDependencies": {
    "electron": "^30.0.0",
    "electron-packager": "^17.1.2"
  }
}`;

  const electronJsMain = `// Electron Main Bootstrap script (main.js)
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    title: "美美与共 · 乐动指尖 吉他智能教室",
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // Load cloud deployed interactive address 
  mainWindow.loadURL('https://ais-pre-hyv4feeacbhjevl47rvzxa-519909971451.us-east1.run.app');
  
  // Clear standard menu for native immersive experience
  Menu.setApplicationMenu(null);
}

app.whenReady().then(() => {
  createWindow();
  
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});`;

  return (
    <div className="manga-card bg-white p-8 border-4 border-slate-900 rounded-2xl w-full">
      <div className="flex items-center gap-2.5 mb-6">
        <Monitor className="w-8 h-8 text-indigo-600" />
        <div>
          <h2 className="text-3xl font-black text-slate-900">💻 桌面电脑端下载与运行中心</h2>
          <p className="text-slate-500 font-bold text-xs mt-0.5">适配 Windows 操作系统与 Apple 苹果电脑 macOS 操作系统</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Method 1: PWA Immersive App (Recommended) */}
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 p-6 rounded-xl border-3 border-slate-900 flex flex-col justify-between" style={{ boxShadow: "5px 5px 0_#000" }}>
          <div>
            <div className="bg-indigo-600 text-white font-extrabold text-xs px-2.5 py-1 rounded inline-block">便捷推荐 ①</div>
            <h3 className="text-xl font-black text-indigo-900 mt-3 mb-2">渐进式桌面应用 (PWA)</h3>
            <p className="text-xs font-semibold text-slate-600 leading-relaxed mb-4">
              直接利用现代浏览器内核将本课件转化为独立的桌面窗口客户端。没有杂乱的网址栏，支持离线资源缓存，且能生成漂亮的桌面图标！
            </p>

            <div className="space-y-3 pl-2 text-xs font-bold text-slate-700">
              <div className="flex items-start gap-1.5">
                <span className="bg-indigo-200 text-indigo-900 w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0">1</span>
                <span>使用 <b>电脑版 Google Chrome / Edge / Safari</b> 浏览器打开本应用网页。</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="bg-indigo-200 text-indigo-900 w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0">2</span>
                <span>在顶部地址栏右侧寻找带有<b>“安装应用 / Install”</b>图标的向下小箭头。</span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="bg-indigo-200 text-indigo-900 w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0">3</span>
                <span>点击同意，课件即会立刻被吸纳到你的桌面和启动坞中，变身精美原生窗体客户端！</span>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-300 pt-3 flex items-center justify-between text-xs font-mono font-black text-indigo-700">
            <span>支持 Win10/Win11 及 mac M1/M2/M3</span>
            <span className="animate-pulse">★ 独立无边框</span>
          </div>
        </div>

        {/* Method 2: App-Mode Headless Scripts */}
        <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 p-6 rounded-xl border-3 border-slate-900 flex flex-col justify-between" style={{ boxShadow: "5px 5px 0_#000" }}>
          <div>
            <div className="bg-amber-600 text-white font-extrabold text-xs px-2.5 py-1 rounded inline-block">一键直达 ②</div>
            <h3 className="text-xl font-black text-amber-900 mt-3 mb-2">极速 App 启动脚本</h3>
            <p className="text-xs font-semibold text-slate-600 leading-relaxed mb-4">
              我们为<b>Windows电脑</b>与<b>苹果MAC电脑</b>分别编写了简易无污染启动批处理脚本。运行即会以无浏览器导航栏的“独立应用模式”呈现课件！
            </p>

            <div className="flex bg-slate-900 rounded-lg p-1.5 text-xs font-bold text-white mb-4">
              <button 
                onClick={() => setActivePlatform("win")}
                className={`flex-1 py-1 text-center rounded flex items-center justify-center gap-1 ${activePlatform === "win" ? "bg-amber-500 text-slate-950" : "text-stone-300"}`}
              >
                <Monitor className="w-3.5 h-3.5" /> Windows 批处理
              </button>
              <button 
                onClick={() => setActivePlatform("mac")}
                className={`flex-1 py-1 text-center rounded flex items-center justify-center gap-1 ${activePlatform === "mac" ? "bg-amber-500 text-slate-950" : "text-stone-300"}`}
              >
                <Apple className="w-3.5 h-3.5" /> macOS 终端
              </button>
            </div>

            {/* Script render text box */}
            <div className="bg-slate-950 text-emerald-400 font-mono text-[10px] p-3 rounded-lg border-2 border-slate-950 overflow-x-auto h-[120px]">
              <pre className="whitespace-pre">{activePlatform === "win" ? winScriptCode : macScriptCode}</pre>
            </div>
          </div>

          <button 
            onClick={() => handleCopy(activePlatform === "win" ? winScriptCode : macScriptCode, activePlatform === "win" ? "windows" : "macos")}
            className="btn-anime w-full justify-center bg-amber-400 hover:bg-amber-500 text-sm mt-4 select-none"
          >
            {copiedText === (activePlatform === "win" ? "windows" : "macos") ? (
              <span className="flex items-center gap-1 text-emerald-800"><Check className="w-4 h-4" /> 已拷贝文件内容</span>
            ) : (
              <span className="flex items-center gap-1"><Copy className="w-4 h-4" /> 复制代码，存为 {activePlatform === "win" ? "guitar.bat" : "guitar.sh"}</span>
            )}
          </button>
        </div>

        {/* Method 3: Dedicated Native Electron Builder */}
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-6 rounded-xl border-3 border-slate-900 flex flex-col justify-between" style={{ boxShadow: "5px 5px 0_#000" }}>
          <div>
            <div className="bg-emerald-600 text-white font-extrabold text-xs px-2.5 py-1 rounded inline-block">商业打包 ③</div>
            <h3 className="text-xl font-black text-emerald-900 mt-3 mb-2">原生电脑客户端打包 (Electron)</h3>
            <p className="text-xs font-semibold text-slate-600 leading-relaxed mb-4">
              如果您需要正式将课件输出为独立运行的 <b>.exe 文件</b> 或苹果 <b>.app / .dmg 双击安装程序</b>，可使用我们的 Electron 脚手架包配置：
            </p>

            <div className="space-y-2 text-xs font-semibold text-slate-700 leading-relaxed">
              <p>1. 本地电脑新建文件夹，运行 <code className="bg-stone-200 px-1 py-0.5 font-mono text-[10px] border border-slate-300">npm init -y</code></p>
              <p>2. 拷贝我们的 <span className="text-emerald-700 font-black">package.json</span> 格式依赖：</p>
              <p>3. 写入 <span className="text-emerald-700 font-black">main.js</span> 作为主运行桥梁，加入打包图标一键输出！</p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => handleCopy(electronJson, "package")}
              className="flex-1 py-2 rounded-lg border-2 border-slate-950 bg-white hover:bg-stone-50 text-slate-950 font-black text-xs flex items-center justify-center gap-1"
            >
              {copiedText === "package" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copiedText === "package" ? "拷贝成功" : "拷贝 package.json"}
            </button>
            <button
              onClick={() => handleCopy(electronJsMain, "mainjs")}
              className="flex-1 py-2 rounded-lg border-2 border-slate-950 bg-white hover:bg-stone-50 text-slate-950 font-black text-xs flex items-center justify-center gap-1"
            >
              {copiedText === "mainjs" ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copiedText === "mainjs" ? "拷贝成功" : "拷贝 main.js"}
            </button>
          </div>
        </div>

      </div>

      <div className="mt-6 flex bg-blue-50 border-2 border-blue-400 p-4 rounded-xl text-xs font-semibold text-blue-900 gap-2 items-center leading-relaxed">
        <Info className="w-5 h-5 shrink-0 text-blue-600" />
        <p>
          <b>多端部署温馨提示：</b>因为本交互课件和智能吉他微程序均采取全响应式排版架构，使用桌面版启动时支持完美拉伸铺满！在大品屏幕或学校投影设备上拉伸至全屏播放，两边的动漫动态背景会给学生们带来极度震撼逼真的交互反馈！
        </p>
      </div>

    </div>
  );
}
