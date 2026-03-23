const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  subject: {
    type: String,
    enum: ["maths", "physique", "sciences-naturelles"],
    required: [true, "La matière est requise"],
  },
  title: {
    type: String,
    required: [true, "Le titre est requis"],
    trim: true,
  },
  chapter: {
    type: Number,
    required: [true, "Le numéro de chapitre est requis"],
  },
  serie: {
    type: [String],
    enum: ["C", "D"],
    required: [true, "La série est requise"],
  },
  summary: {
    type: String,
    default: "",
  },
  content: {
    type: String,
    default: "",
  },
  summaryFile: {
    type: String,
    default: "",
  },
  keyFormulas: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

courseSchema.index({ subject: 1, serie: 1 });

module.exports = mongoose.model("Course", courseSchema);
