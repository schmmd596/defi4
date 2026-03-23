const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenterativeModel({ model: "gemini-3-flash-preview" });

module.exports = { genAI, model };
