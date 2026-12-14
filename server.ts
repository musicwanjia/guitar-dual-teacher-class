import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Ensure lazy initialization or safe fallback if API key is not present
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("[Warning] GEMINI_API_KEY is not defined. AI Assistant will operate with mock responses.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Endpoints
  app.post("/api/assistant", async (req, res) => {
    try {
      const { message, history } = req.body;
      const ai = getGeminiClient();
      
      if (!ai) {
        // Fallback friendly mock response if API Key is missing
        return res.json({
          text: `🎸 哩厚！我是超级吉他助教豆包！(当前处于离线演示模式)\n\n按弦要用占极少数部分的指尖垂直立起按在品丝后方哦，这样声音才清脆！如果还痛的话，说明你的手指正在长出勇敢的茧子呢！加油加油！建议每天跟着我练习10分钟！✨`
        });
      }

      const systemInstruction = `You are Doubao (豆包), a hyper-enthusiastic, robotic cartoon assistant for an interactive guitar dual-teacher classroom. 
You speak in fluent Chinese with lots of energy, using exclamation marks, guitar analogies (like "扫弦", "爬格子", "大横按"), emojis (🎸, ✨, 🤖, ⚡), and happy tone expressions. 
Answer the user's guitar questions warmly, keeping responses polite, visually clean (with bullet points or bold text), and concise (around 100-150 words).`;

      const contents = [];
      if (history && Array.isArray(history)) {
        for (const item of history) {
          contents.push({
            role: item.role === "assistant" ? "model" : "user",
            parts: [{ text: item.text }]
          });
        }
      }
      contents.push({ role: "user", parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "服务器内部错误" });
    }
  });

  // Serve static assets & route to SPA
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
