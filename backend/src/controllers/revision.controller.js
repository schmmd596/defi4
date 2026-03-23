const RevisionPlan = require("../models/RevisionPlan");

// GET /api/revision
exports.getRevisionPlan = async (req, res, next) => {
  try {
    const userId = req.user._id;

    let plan = await RevisionPlan.findOne({ userId }).populate(
      "entries.courseId",
      "title subject chapter"
    );

    if (!plan) {
      plan = { userId, entries: [] };
    }

    res.json({ plan });
  } catch (error) {
    next(error);
  }
};

// POST /api/revision
exports.addEntry = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { date, subject, courseId, description, time } = req.body;

    if (!date || !subject) {
      return res.status(400).json({
        message: "La date et la matière sont requises.",
      });
    }

    let plan = await RevisionPlan.findOne({ userId });

    if (!plan) {
      plan = new RevisionPlan({ userId, entries: [] });
    }

    plan.entries.push({
      date: new Date(date),
      time: time || null,
      subject,
      courseId: courseId || null,
      description: description || "",
      done: false,
    });

    await plan.save();

    res.status(201).json({
      message: "Entrée ajoutée au plan de révision.",
      entry: plan.entries[plan.entries.length - 1],
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/revision/:entryId
exports.updateEntry = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { entryId } = req.params;
    const updates = req.body;

    const plan = await RevisionPlan.findOne({ userId });
    if (!plan) {
      return res.status(404).json({ message: "Plan de révision introuvable." });
    }

    const entry = plan.entries.id(entryId);
    if (!entry) {
      return res.status(404).json({ message: "Entrée introuvable." });
    }

    // If entry is done, only allow unchecking (setting done to false)
    if (entry.done) {
      if (updates.done === false) {
        entry.done = false;
      } else {
        return res.status(400).json({
          message:
            "Impossible de modifier une tâche terminée. Décochez-la d'abord.",
        });
      }
    } else {
      // Entry is not done: allow all updates
      if (updates.date !== undefined) entry.date = new Date(updates.date);
      if (updates.time !== undefined) entry.time = updates.time || null;
      if (updates.subject !== undefined) entry.subject = updates.subject;
      if (updates.courseId !== undefined) entry.courseId = updates.courseId;
      if (updates.description !== undefined)
        entry.description = updates.description;
      if (updates.done !== undefined) entry.done = updates.done;
    }

    await plan.save();

    res.json({ message: "Entrée mise à jour.", entry });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/revision/:entryId
exports.deleteEntry = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { entryId } = req.params;

    const plan = await RevisionPlan.findOne({ userId });
    if (!plan) {
      return res.status(404).json({ message: "Plan de révision introuvable." });
    }

    const entry = plan.entries.id(entryId);
    if (!entry) {
      return res.status(404).json({ message: "Entrée introuvable." });
    }

    if (entry.done) {
      return res.status(400).json({
        message:
          "Impossible de supprimer une tâche terminée. Décochez-la d'abord.",
      });
    }

    plan.entries.pull(entryId);
    await plan.save();

    res.json({ message: "Entrée supprimée du plan de révision." });
  } catch (error) {
    next(error);
  }
};
