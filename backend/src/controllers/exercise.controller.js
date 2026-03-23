const Exercise = require("../models/Exercise");
const Progress = require("../models/Progress");
const { generateResponse } = require("../services/gemini.service");

// GET /api/exercises
exports.listExercises = async (req, res, next) => {
  try {
    const { subject, serie, difficulty, type, courseId } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;
    if (serie) filter.serie = serie;
    if (difficulty) filter.difficulty = difficulty;
    if (type) filter.type = type;
    if (courseId) filter.courseId = courseId;

    const exercises = await Exercise.find(filter)
      .select("subject type difficulty serie question options points courseId")
      .populate("courseId", "title chapter")
      .sort({ subject: 1, difficulty: 1 });

    res.json({ exercises });
  } catch (error) {
    next(error);
  }
};

// GET /api/exercises/:id
exports.getExercise = async (req, res, next) => {
  try {
    const exercise = await Exercise.findById(req.params.id).populate("courseId", "title chapter");

    if (!exercise) {
      return res.status(404).json({ message: "Exercice introuvable." });
    }

    // Don't reveal the answer in the response
    const exerciseObj = exercise.toObject();
    delete exerciseObj.correctAnswer;
    delete exerciseObj.explanation;

    // Check if user has already completed this exercise
    if (req.user) {
      const progress = await Progress.findOne({
        userId: req.user._id,
        exerciseId: exercise._id,
      }).sort({ completedAt: -1 });

      if (progress) {
        exerciseObj.alreadyDone = true;
        exerciseObj.previousAnswer = progress.answers.submitted;
        exerciseObj.previousScore = progress.score;
      }
    }

    res.json({ exercise: exerciseObj });
  } catch (error) {
    next(error);
  }
};

// POST /api/exercises/:id/ask-ai
exports.askAI = async (req, res, next) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ message: "La question est requise." });
    }

    const exercise = await Exercise.findById(req.params.id);
    if (!exercise) {
      return res.status(404).json({ message: "Exercice introuvable." });
    }

    const optionsText = exercise.options && exercise.options.length > 0
      ? exercise.options.map((o) => {
          const label = o.label || "";
          const text = typeof o === "string" ? o : o.text || "";
          return `${label}: ${text}`;
        }).join(", ")
      : "Pas d'options (réponse libre)";

    const prompt =
      `L'élève travaille sur cet exercice: ${exercise.question}. ` +
      `Les options sont: ${optionsText}. ` +
      `L'élève demande: ${question}. ` +
      `Aide-le à comprendre sans donner directement la réponse.`;

    const aiText = await generateResponse(prompt);

    res.json({ response: aiText });
  } catch (error) {
    next(error);
  }
};

// POST /api/exercises/:id/submit
exports.submitAnswer = async (req, res, next) => {
  try {
    const { answer } = req.body;

    if (!answer) {
      return res.status(400).json({ message: "La réponse est requise." });
    }

    const exercise = await Exercise.findById(req.params.id);
    if (!exercise) {
      return res.status(404).json({ message: "Exercice introuvable." });
    }

    const isCorrect = answer.trim().toUpperCase() === exercise.correctAnswer.trim().toUpperCase();
    const score = isCorrect ? exercise.points : 0;

    // Save progress
    await Progress.create({
      userId: req.user._id,
      exerciseId: exercise._id,
      score,
      answers: { submitted: answer, correct: exercise.correctAnswer },
    });

    res.json({
      correct: isCorrect,
      score,
      maxPoints: exercise.points,
      correctAnswer: exercise.correctAnswer,
      explanation: exercise.explanation,
    });
  } catch (error) {
    next(error);
  }
};
