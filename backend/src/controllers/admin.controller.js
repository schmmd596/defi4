const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Course = require("../models/Course");
const Exercise = require("../models/Exercise");
const Annale = require("../models/Annale");

// ─── Dashboard Stats ────────────────────────────────────
exports.getStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalCourses,
      totalExercises,
      totalAnnales,
      totalCoursesSerieC,
      totalCoursesSerieD,
      totalExercisesQCM,
      totalExercisesStructured,
    ] = await Promise.all([
      User.countDocuments(),
      Course.countDocuments(),
      Exercise.countDocuments(),
      Annale.countDocuments(),
      Course.countDocuments({ serie: "C" }),
      Course.countDocuments({ serie: "D" }),
      Exercise.countDocuments({ type: "qcm" }),
      Exercise.countDocuments({ type: "structured" }),
    ]);

    res.json({
      totalUsers,
      totalCourses,
      totalExercises,
      totalAnnales,
      totalCoursesSerieC,
      totalCoursesSerieD,
      totalExercisesQCM,
      totalExercisesStructured,
    });
  } catch (error) {
    next(error);
  }
};

// ─── Users Management ───────────────────────────────────
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

exports.createUser = async (req, res, next) => {
  try {
    const { name, email, password, serie, role } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Cet email est déjà utilisé." });
    }

    const userData = { name, email, password, role: role || "student" };
    if (serie) userData.serie = serie;

    const user = await User.create(userData);
    const userObj = user.toJSON();
    res.status(201).json(userObj);
  } catch (error) {
    next(error);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const { name, email, role, serie, password } = req.body;
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (role !== undefined) updateData.role = role;
    if (serie !== undefined) updateData.serie = serie || null;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable." });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    if (req.user._id.toString() === req.params.id) {
      return res
        .status(403)
        .json({ message: "Vous ne pouvez pas supprimer votre propre compte" });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable." });
    }

    res.json({ message: "Utilisateur supprimé avec succès." });
  } catch (error) {
    next(error);
  }
};

// ─── Courses Management ─────────────────────────────────
exports.getCourses = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.serie) filter.serie = req.query.serie;

    const courses = await Course.find(filter).sort({ chapter: 1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

exports.createCourse = async (req, res, next) => {
  try {
    let { subject, title, chapter, serie, summary, content, keyFormulas } = req.body;
    if (typeof serie === "string") {
      try { serie = JSON.parse(serie); } catch { serie = [serie]; }
    }
    chapter = Number(chapter);

    // Shift existing chapters
    if (subject && chapter && serie) {
      await Course.updateMany(
        {
          subject,
          serie: { $in: Array.isArray(serie) ? serie : [serie] },
          chapter: { $gte: chapter },
        },
        { $inc: { chapter: 1 } }
      );
    }

    const courseData = { subject, title, chapter, serie, summary: summary || "", content: content || "", keyFormulas: keyFormulas || [] };
    if (req.files?.summaryFile?.[0]) {
      courseData.summaryFile = "/uploads/" + req.files.summaryFile[0].filename;
    }

    const course = await Course.create(courseData);
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

exports.updateCourse = async (req, res, next) => {
  try {
    let { subject, title, chapter, serie, summary, content, keyFormulas } = req.body;
    if (typeof serie === "string") {
      try { serie = JSON.parse(serie); } catch { serie = [serie]; }
    }

    const updateData = {};
    if (subject) updateData.subject = subject;
    if (title) updateData.title = title;
    if (chapter) updateData.chapter = Number(chapter);
    if (serie) updateData.serie = serie;
    if (summary !== undefined) updateData.summary = summary;
    if (content !== undefined) updateData.content = content;
    if (keyFormulas !== undefined) updateData.keyFormulas = keyFormulas;
    if (req.files?.summaryFile?.[0]) {
      updateData.summaryFile = "/uploads/" + req.files.summaryFile[0].filename;
    }

    const course = await Course.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!course) {
      return res.status(404).json({ message: "Cours introuvable." });
    }

    res.json(course);
  } catch (error) {
    next(error);
  }
};

exports.deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Cours introuvable." });
    }

    // Decrement chapter numbers for courses with same subject/serie where chapter > deleted chapter
    await Course.updateMany(
      {
        subject: course.subject,
        serie: { $in: course.serie },
        chapter: { $gt: course.chapter },
      },
      { $inc: { chapter: -1 } }
    );

    res.json({ message: "Cours supprimé avec succès." });
  } catch (error) {
    next(error);
  }
};

// ─── Exercises Management ───────────────────────────────
exports.getExercises = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.serie) filter.serie = req.query.serie;
    if (req.query.type) filter.type = req.query.type;

    const exercises = await Exercise.find(filter)
      .populate("courseId", "title chapter")
      .sort({ createdAt: -1 });
    res.json(exercises);
  } catch (error) {
    next(error);
  }
};

// Helper: parse exercise body from multipart form data
function parseExerciseBody(req) {
  const body = { ...req.body };

  // Parse options if sent as JSON string
  if (typeof body.options === "string") {
    try {
      body.options = JSON.parse(body.options);
    } catch {
      body.options = [];
    }
  }

  // Parse points as number
  if (body.points !== undefined) {
    body.points = Number(body.points);
  }

  // Handle courseId (link to chapter)
  if (body.courseId === '' || body.courseId === 'null') {
    body.courseId = null;
  }

  // Handle file uploads
  if (req.files) {
    if (req.files.questionFile && req.files.questionFile[0]) {
      body.questionImage = `/uploads/${req.files.questionFile[0].filename}`;
    }
    if (req.files.correctionFile && req.files.correctionFile[0]) {
      body.correctionImage = `/uploads/${req.files.correctionFile[0].filename}`;
    }
  }

  return body;
}

exports.createExercise = async (req, res, next) => {
  try {
    const data = parseExerciseBody(req);
    const exercise = await Exercise.create(data);
    res.status(201).json(exercise);
  } catch (error) {
    next(error);
  }
};

exports.updateExercise = async (req, res, next) => {
  try {
    const data = parseExerciseBody(req);
    const exercise = await Exercise.findByIdAndUpdate(
      req.params.id,
      data,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!exercise) {
      return res.status(404).json({ message: "Exercice introuvable." });
    }

    res.json(exercise);
  } catch (error) {
    next(error);
  }
};

exports.deleteExercise = async (req, res, next) => {
  try {
    const exercise = await Exercise.findByIdAndDelete(req.params.id);

    if (!exercise) {
      return res.status(404).json({ message: "Exercice introuvable." });
    }

    res.json({ message: "Exercice supprimé avec succès." });
  } catch (error) {
    next(error);
  }
};

// ─── Annales Management ─────────────────────────────────
exports.getAnnales = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.serie) filter.serie = req.query.serie;
    if (req.query.subject) filter.subject = req.query.subject;

    const annales = await Annale.find(filter).sort({ year: -1, session: 1 });
    res.json(annales);
  } catch (error) {
    next(error);
  }
};

exports.createAnnale = async (req, res, next) => {
  try {
    const data = { ...req.body };

    // Parse exercises from JSON string if sent via multipart form
    if (typeof data.exercises === "string") {
      data.exercises = JSON.parse(data.exercises);
    }

    // Handle file uploads
    if (req.files) {
      if (req.files.annaleFile && req.files.annaleFile[0]) {
        data.annaleFile = "/uploads/" + req.files.annaleFile[0].filename;
      }
      if (req.files.correctionFile && req.files.correctionFile[0]) {
        data.correctionFile = "/uploads/" + req.files.correctionFile[0].filename;
      }
    }

    const annale = await Annale.create(data);
    res.status(201).json(annale);
  } catch (error) {
    next(error);
  }
};

exports.updateAnnale = async (req, res, next) => {
  try {
    const data = { ...req.body };

    // Parse exercises from JSON string if sent via multipart form
    if (typeof data.exercises === "string") {
      data.exercises = JSON.parse(data.exercises);
    }

    // Handle file uploads
    if (req.files) {
      if (req.files.annaleFile && req.files.annaleFile[0]) {
        data.annaleFile = "/uploads/" + req.files.annaleFile[0].filename;
      }
      if (req.files.correctionFile && req.files.correctionFile[0]) {
        data.correctionFile = "/uploads/" + req.files.correctionFile[0].filename;
      }
    }

    const annale = await Annale.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

    if (!annale) {
      return res.status(404).json({ message: "Annale introuvable." });
    }

    res.json(annale);
  } catch (error) {
    next(error);
  }
};

exports.deleteAnnale = async (req, res, next) => {
  try {
    const annale = await Annale.findByIdAndDelete(req.params.id);

    if (!annale) {
      return res.status(404).json({ message: "Annale introuvable." });
    }

    res.json({ message: "Annale supprimée avec succès." });
  } catch (error) {
    next(error);
  }
};
