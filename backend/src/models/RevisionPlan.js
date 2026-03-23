const mongoose = require("mongoose");

const revisionPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  entries: [
    {
      date: {
        type: Date,
        required: true,
      },
      time: {
        type: String,
        default: null,
      },
      subject: {
        type: String,
        enum: ["maths", "physique", "sciences-naturelles"],
        required: true,
      },
      courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        default: null,
      },
      description: {
        type: String,
        default: "",
      },
      done: {
        type: Boolean,
        default: false,
      },
    },
  ],
});

revisionPlanSchema.index({ userId: 1 });

module.exports = mongoose.model("RevisionPlan", revisionPlanSchema);
