const ChatHistory = require("../models/ChatHistory");
const { generateResponse } = require("../services/gemini.service");

// POST /api/chat/message
exports.sendMessage = async (req, res, next) => {
  try {
    const { message, subject, conversationId } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Le message est requis." });
    }

    const userId = req.user._id;
    let chatHistory;

    if (conversationId) {
      chatHistory = await ChatHistory.findOne({ _id: conversationId, userId });
      if (!chatHistory) {
        return res.status(404).json({ message: "Conversation introuvable." });
      }
    } else {
      // Create new conversation
      chatHistory = new ChatHistory({
        userId,
        messages: [],
        subject: subject || "general",
        title: message.substring(0, 60) + (message.length > 60 ? "..." : ""),
      });
    }

    // Build conversation history for AI
    const conversationHistory = chatHistory.messages.map((m) => ({
      role: m.role === "assistant" ? "model" : m.role,
      content: m.content,
    }));

    // Call AI
    let responseText;
    try {
      responseText = await generateResponse(message, conversationHistory);
    } catch (error) {
      return res.status(503).json({
        message:
          error.message ||
          "Le service IA est temporairement indisponible. Veuillez reessayer plus tard.",
      });
    }

    // Save user message and response
    chatHistory.messages.push({
      role: "user",
      content: message,
      timestamp: new Date(),
    });
    chatHistory.messages.push({
      role: "assistant",
      content: responseText,
      timestamp: new Date(),
    });

    if (subject) chatHistory.subject = subject;
    await chatHistory.save();

    res.json({
      response: responseText,
      conversationId: chatHistory._id,
      title: chatHistory.title,
      messageCount: chatHistory.messages.length,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/chat/conversations - list all conversations
exports.getConversations = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const conversations = await ChatHistory.find({ userId })
      .select("title subject createdAt updatedAt messages")
      .sort({ updatedAt: -1 });

    const result = conversations.map((c) => ({
      _id: c._id,
      title: c.title,
      subject: c.subject,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
      messageCount: c.messages.length,
      lastMessage: c.messages.length > 0
        ? c.messages[c.messages.length - 1].content.substring(0, 80)
        : "",
    }));

    res.json(result);
  } catch (error) {
    next(error);
  }
};

// GET /api/chat/conversations/:id - get a single conversation
exports.getConversation = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const chatHistory = await ChatHistory.findOne({ _id: id, userId });

    if (!chatHistory) {
      return res.status(404).json({ message: "Conversation introuvable." });
    }

    res.json({
      _id: chatHistory._id,
      title: chatHistory.title,
      subject: chatHistory.subject,
      messages: chatHistory.messages,
      createdAt: chatHistory.createdAt,
      updatedAt: chatHistory.updatedAt,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/chat/conversations/:id - rename conversation
exports.renameConversation = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const { title } = req.body;

    const chatHistory = await ChatHistory.findOneAndUpdate(
      { _id: id, userId },
      { title },
      { new: true }
    );

    if (!chatHistory) {
      return res.status(404).json({ message: "Conversation introuvable." });
    }

    res.json({ message: "Conversation renommee.", title: chatHistory.title });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/chat/conversations/:id - delete a single conversation
exports.deleteConversation = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const result = await ChatHistory.findOneAndDelete({ _id: id, userId });

    if (!result) {
      return res.status(404).json({ message: "Conversation introuvable." });
    }

    res.json({ message: "Conversation supprimee." });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/chat/history - delete all conversations (backward compat)
exports.clearHistory = async (req, res, next) => {
  try {
    const userId = req.user._id;
    await ChatHistory.deleteMany({ userId });
    res.json({ message: "Historique de conversation supprime." });
  } catch (error) {
    next(error);
  }
};

// GET /api/chat/history - backward compat (returns latest conversation)
exports.getHistory = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const chatHistory = await ChatHistory.findOne({ userId }).sort({ updatedAt: -1 });

    if (!chatHistory) {
      return res.json({ messages: [], subject: "general" });
    }

    res.json({
      messages: chatHistory.messages,
      subject: chatHistory.subject,
      updatedAt: chatHistory.updatedAt,
      conversationId: chatHistory._id,
    });
  } catch (error) {
    next(error);
  }
};
