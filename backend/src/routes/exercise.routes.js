const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const exerciseController = require("../controllers/exercise.controller");

// GET /api/exercises
router.get("/", auth, exerciseController.listExercises);

// GET /api/exercises/:id
router.get("/:id", auth, exerciseController.getExercise);

// POST /api/exercises/:id/submit
router.post("/:id/submit", auth, exerciseController.submitAnswer);

// POST /api/exercises/:id/ask-ai
router.post("/:id/ask-ai", auth, exerciseController.askAI);

module.exports = router;
