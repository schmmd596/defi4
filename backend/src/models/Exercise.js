const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema({
  subject: {
    type: String,
    enum: ["maths", "physique", "sciences-naturelles"],
    required: [true, "La matière est requise"],
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    default: null,
  },
  type: {
    type: String,
    enum: ["qcm", "structured"],
    required: [true, "Le type d'exercice est requis"],
  },
  difficulty: {
    type: String,
    enum: ["facile", "moyen", "difficile"],
    default: "moyen",
  },
  serie: {
    type: String,
    enum: ["C", "D"],
    required: [true, "La série est requise"],
  },
  question: {
    type: String,
    default: "",
  },
  questionImage: {
    type: String,
    default: "",
  },
  correctionImage: {
    type: String,
    default: "",
  },
  options: [
    {
      label: { type: String, required: true },
      text: { type: String, required: true },
    },
  ],
  correctAnswer: {
    type: String,
    default: "",
  },
  explanation: {
    type: String,
    default: "",
  },
  points: {
    type: Number,
    default: 1,
  },
});

exerciseSchema.index({ subject: 1, serie: 1, difficulty: 1 });

module.exports = mongoose.model("Exercise", exerciseSchema);
