const Groq = require("groq-sdk");

const SYSTEM_PROMPT =
  "Tu es un assistant pédagogique spécialisé dans la préparation du baccalauréat mauritanien (séries C et D). " +
  "Tu aides les élèves en Mathématiques, Physique et Sciences Naturelles. " +
  "Réponds toujours en français. Sois pédagogique, encourage l'élève, et donne des explications claires avec des exemples. " +
  "Utilise des formules mathématiques quand c'est nécessaire.";

let groqClient = null;
let geminiModel = null;

function getGroqClient() {
  if (!groqClient && process.env.GROQ_API_KEY) {
    groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groqClient;
}

function getGeminiModel() {
  if (!geminiModel && process.env.GEMINI_API_KEY) {
    try {
      const { model } = require("../config/gemini");
      geminiModel = model;
    } catch (e) {
      console.error("Gemini init failed:", e.message);
    }
  }
  return geminiModel;
}

async function generateWithGroq(userMessage, conversationHistory = []) {
  const client = getGroqClient();
  if (!client) throw new Error("Groq API key not configured");

  const messages = [{ role: "system", content: SYSTEM_PROMPT }];

  for (const msg of conversationHistory) {
    messages.push({
      role: msg.role === "model" ? "assistant" : "user",
      content: msg.content,
    });
  }
  messages.push({ role: "user", content: userMessage });

  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages,
    temperature: 0.7,
    max_tokens: 2048,
  });

  return response.choices[0].message.content;
}

async function generateWithGemini(userMessage, conversationHistory = []) {
  const model = getGeminiModel();
  if (!model) throw new Error("Gemini API key not configured");

  const contents = [];

  if (conversationHistory.length === 0) {
    contents.push({
      role: "user",
      parts: [{ text: SYSTEM_PROMPT + "\n\n" + userMessage }],
    });
  } else {
    for (let i = 0; i < conversationHistory.length; i++) {
      const msg = conversationHistory[i];
      let text = msg.content;
      if (i === 0 && msg.role === "user") {
        text = SYSTEM_PROMPT + "\n\n" + text;
      }
      contents.push({
        role: msg.role === "model" ? "model" : "user",
        parts: [{ text }],
      });
    }
    contents.push({ role: "user", parts: [{ text: userMessage }] });
  }

  const result = await model.generateContent({ contents });
  return result.response.text();
}

async function generateResponse(userMessage, conversationHistory = []) {
  // Try Groq first (if configured), then Gemini
  const providers = [];
  if (process.env.GROQ_API_KEY) providers.push({ name: "Groq", fn: generateWithGroq });
  if (process.env.GEMINI_API_KEY) providers.push({ name: "Gemini", fn: generateWithGemini });

  if (providers.length === 0) {
    throw new Error("Aucune API IA configurée. Veuillez configurer GROQ_API_KEY ou GEMINI_API_KEY.");
  }

  for (const provider of providers) {
    try {
      console.log(`Tentative avec ${provider.name}...`);
      const result = await provider.fn(userMessage, conversationHistory);
      console.log(`Réponse obtenue via ${provider.name}`);
      return result;
    } catch (error) {
      console.error(`Erreur ${provider.name}:`, error.message);
      continue;
    }
  }

  throw new Error(
    "Le service IA est temporairement indisponible. Veuillez réessayer plus tard."
  );
}

module.exports = { generateResponse, SYSTEM_PROMPT };
