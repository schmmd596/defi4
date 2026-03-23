const Annale = require("../models/Annale");

// GET /api/annales
exports.listAnnales = async (req, res, next) => {
  try {
    const { subject, serie, year } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;
    if (serie) filter.serie = serie;
    if (year) filter.year = parseInt(year);

    const annales = await Annale.find(filter)
      .select("year session subject serie exercises annaleFile correctionFile")
      .sort({ year: -1, subject: 1 });

    // Strip corrections from list view
    const annalesWithoutCorrections = annales.map((a) => {
      const obj = a.toObject();
      if (obj.exercises) {
        obj.exercises = obj.exercises.map((ex) => ({
          number: ex.number,
          title: ex.title,
          text: ex.text,
          points: ex.points,
        }));
      }
      return obj;
    });

    res.json({ annales: annalesWithoutCorrections });
  } catch (error) {
    next(error);
  }
};

// GET /api/annales/:id
exports.getAnnale = async (req, res, next) => {
  try {
    const annale = await Annale.findById(req.params.id);

    if (!annale) {
      return res.status(404).json({ message: "Annale introuvable." });
    }

    res.json({ annale });
  } catch (error) {
    next(error);
  }
};
