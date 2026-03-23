const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const chatController = require("../controllers/chat.controller");

// POST /api/chat/message
router.post("/message", auth, chatController.sendMessage);

// GET /api/chat/conversations
router.get("/conversations", auth, chatController.getConversations);

// GET /api/chat/conversations/:id
router.get("/conversations/:id", auth, chatController.getConversation);

// PUT /api/chat/conversations/:id
router.put("/conversations/:id", auth, chatController.renameConversation);

// DELETE /api/chat/conversations/:id
router.delete("/conversations/:id", auth, chatController.deleteConversation);

// GET /api/chat/history (backward compat)
router.get("/history", auth, chatController.getHistory);

// DELETE /api/chat/history
router.delete("/history", auth, chatController.clearHistory);

module.exports = router;
