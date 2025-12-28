import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const genAI = new GoogleGenerativeAI("AIzaSyA1oiiGOoavVs8tVnhoaB1sTgbWJuhsBWw");
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

// Conversation memory
let history = [];

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;
    history.push(`User: ${userMessage}`);
    if (history.length > 6) history.shift();

    const prompt = `
You are BeKind AI — an advanced, compassionate cyberbullying support assistant.

Rules:
- Respond like Google Search + a therapist
- Be empathetic, calm, intelligent
- Give clear explanations and steps
- NEVER encourage self-harm
- Encourage reaching trusted people if needed

Conversation:
${history.join("\n")}

AI:
`;

    const result = await model.generateContent(prompt);
    const reply = result.response.text();

    history.push(`AI: ${reply}`);
    res.json({ reply });

  } catch (err) {
    res.json({ reply: "I’m here with you. Please try again." });
  }
});

app.listen(3000, () => {
  console.log("✅ BeKind AI running at http://localhost:3000");
});