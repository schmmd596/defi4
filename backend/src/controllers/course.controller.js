const Course = require("../models/Course");
const { generateResponse } = require("../services/gemini.service");

// GET /api/courses
exports.listCourses = async (req, res, next) => {
  try {
    const { subject, serie } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;
    if (serie) filter.serie = serie;

    const courses = await Course.find(filter)
      .select("subject title chapter serie summary keyFormulas createdAt")
      .sort({ subject: 1, chapter: 1 });

    res.json({ courses });
  } catch (error) {
    next(error);
  }
};

// GET /api/courses/:id
exports.getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Cours introuvable." });
    }

    res.json({ course });
  } catch (error) {
    next(error);
  }
};

// POST /api/courses/:id/explain
exports.explainCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Cours introuvable." });
    }

    const question =
      req.body.question ||
      "Explique-moi ce chapitre de manière simple et claire avec des exemples.";

    const prompt = `L'élève étudie le chapitre suivant: ${course.title}. Contenu: ${course.content}. L'élève demande: ${question}. Explique-lui ce chapitre de manière claire et pédagogique en français, avec des exemples concrets.`;

    const text = await generateResponse(prompt);

    res.json({ response: text });
  } catch (error) {
    next(error);
  }
};
