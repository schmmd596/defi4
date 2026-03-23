const mongoose = require("mongoose");

const annaleSchema = new mongoose.Schema({
  year: {
    type: Number,
    required: [true, "L'année est requise"],
  },
  session: {
    type: String,
    required: [true, "La session est requise"],
    trim: true,
  },
  subject: {
    type: String,
    enum: ["maths", "physique", "sciences-naturelles"],
    required: [true, "La matière est requise"],
  },
  serie: {
    type: String,
    enum: ["C", "D"],
    required: [true, "La série est requise"],
  },
  exercises: [
    {
      number: { type: Number, required: true },
      title: { type: String, default: "" },
      text: { type: String, default: "" },
      points: { type: Number, default: 0 },
      correction: { type: String, default: "" },
    },
  ],
  annaleFile: { type: String, default: "" },
  correctionFile: { type: String, default: "" },
});

annaleSchema.index({ year: -1, subject: 1, serie: 1 });

module.exports = mongoose.model("Annale", annaleSchema);
