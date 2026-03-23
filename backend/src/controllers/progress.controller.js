const Progress = require("../models/Progress");
const Exercise = require("../models/Exercise");

// GET /api/progress/stats
exports.getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Total exercises completed
    const totalExercises = await Progress.countDocuments({ userId });

    // Average score per subject
    const avgBySubject = await Progress.aggregate([
      { $match: { userId } },
      {
        $lookup: {
          from: "exercises",
          localField: "exerciseId",
          foreignField: "_id",
          as: "exercise",
        },
      },
      { $unwind: "$exercise" },
      {
        $group: {
          _id: "$exercise.subject",
          avgScore: { $avg: "$score" },
          totalAttempts: { $sum: 1 },
          totalCorrect: {
            $sum: { $cond: [{ $gt: ["$score", 0] }, 1, 0] },
          },
        },
      },
    ]);

    // Calculate streak (consecutive days with at least one exercise)
    const recentProgress = await Progress.find({ userId })
      .sort({ completedAt: -1 })
      .select("completedAt")
      .limit(365);

    let streak = 0;
    if (recentProgress.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const uniqueDays = new Set();
      recentProgress.forEach((p) => {
        const d = new Date(p.completedAt);
        d.setHours(0, 0, 0, 0);
        uniqueDays.add(d.getTime());
      });

      const sortedDays = Array.from(uniqueDays).sort((a, b) => b - a);
      const oneDayMs = 86400000;

      // Check if the most recent activity is today or yesterday
      if (sortedDays[0] >= today.getTime() - oneDayMs) {
        streak = 1;
        for (let i = 1; i < sortedDays.length; i++) {
          if (sortedDays[i - 1] - sortedDays[i] === oneDayMs) {
            streak++;
          } else {
            break;
          }
        }
      }
    }

    const subjectStats = {};
    avgBySubject.forEach((s) => {
      subjectStats[s._id] = {
        avgScore: Math.round(s.avgScore * 100) / 100,
        totalAttempts: s.totalAttempts,
        totalCorrect: s.totalCorrect,
        successRate:
          s.totalAttempts > 0
            ? Math.round((s.totalCorrect / s.totalAttempts) * 100)
            : 0,
      };
    });

    res.json({
      stats: {
        totalExercises,
        streak,
        bySubject: subjectStats,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/progress/history
exports.getHistory = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { limit = 20, offset = 0 } = req.query;

    const history = await Progress.find({ userId })
      .populate("exerciseId", "subject question type difficulty points")
      .sort({ completedAt: -1 })
      .skip(parseInt(offset))
      .limit(parseInt(limit));

    const total = await Progress.countDocuments({ userId });

    res.json({ history, total });
  } catch (error) {
    next(error);
  }
};
