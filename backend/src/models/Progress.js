const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  exerciseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Exercise",
    required: true,
  },
  score: {
    type: Number,
    required: true,
    min: 0,
  },
  answers: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
  completedAt: {
    type: Date,
    default: Date.now,
  },
});

progressSchema.index({ userId: 1, completedAt: -1 });
progressSchema.index({ userId: 1, exerciseId: 1 });

module.exports = mongoose.model("Progress", progressSchema);
