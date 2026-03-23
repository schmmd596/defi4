const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  subject: {
    type: String,
    enum: ["maths", "physique", "sciences-naturelles", "general"],
    default: "general",
  },
  file: { type: String, required: true },
  fileType: { type: String, enum: ["pdf", "image"], default: "pdf" },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Book", bookSchema);
