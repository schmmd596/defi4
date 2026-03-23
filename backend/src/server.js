require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

const path = require("path");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}));
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: false,
    frameguard: false,
  })
);
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/courses", require("./routes/course.routes"));
app.use("/api/exercises", require("./routes/exercise.routes"));
app.use("/api/annales", require("./routes/annale.routes"));
app.use("/api/progress", require("./routes/progress.routes"));
app.use("/api/chat", require("./routes/chat.routes"));
app.use("/api/revision", require("./routes/revision.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/books", require("./routes/book.routes"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handler
app.use(errorHandler);

// Start server
async function start() {
  try {
    await connectDB();

    // Run seed on first start (idempotent)
    const seed = require("./seed/seed");
    await seed();

    app.listen(PORT, () => {
      console.log(`Serveur démarré sur le port ${PORT}`);
    });
  } catch (error) {
    console.error("Erreur au démarrage:", error.message);
    process.exit(1);
  }
}

start();

module.exports = app;
