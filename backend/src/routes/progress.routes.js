const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const progressController = require("../controllers/progress.controller");

// GET /api/progress/stats
router.get("/stats", auth, progressController.getStats);

// GET /api/progress/history
router.get("/history", auth, progressController.getHistory);

module.exports = router;
