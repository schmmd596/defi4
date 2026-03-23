require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Course = require("../models/Course");
const Exercise = require("../models/Exercise");
const Annale = require("../models/Annale");

const coursesData = require("./courses.seed");
const exercisesData = require("./exercises.seed");
const annalesData = require("./annales.seed");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/bacprep";

async function seed() {
  try {
    console.log("Connexion à MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("Connecté à MongoDB.");

    // --- Demo User ---
    const existingUser = await User.findOne({ email: "demo@bacprep.mr" });
    if (!existingUser) {
      await User.create({
        name: "Demo User",
        email: "demo@bacprep.mr",
        password: "demo",
        serie: "D",
        role: "student",
      });
      console.log("Utilisateur démo créé (demo@bacprep.mr / demo)");
    } else {
      console.log("Utilisateur démo existe déjà, ignoré.");
    }

    // --- Admin User ---
    const existingAdmin = await User.findOne({ email: "admin@bacprep.mr" });
    if (!existingAdmin) {
      await User.create({
        name: "Admin",
        email: "admin@bacprep.mr",
        password: "admin123",
        serie: null,
        role: "admin",
      });
      console.log("Utilisateur admin créé (admin@bacprep.mr / admin123)");
    } else {
      console.log("Utilisateur admin existe déjà, ignoré.");
    }

    // --- Courses ---
    const courseCount = await Course.countDocuments();
    if (courseCount === 0) {
      await Course.insertMany(coursesData);
      console.log(`${coursesData.length} cours insérés.`);
    } else {
      console.log(`${courseCount} cours existent déjà, ignoré.`);
    }

    // --- Exercises ---
    const exerciseCount = await Exercise.countDocuments();
    if (exerciseCount === 0) {
      await Exercise.insertMany(exercisesData);
      console.log(`${exercisesData.length} exercices insérés.`);
    } else {
      console.log(`${exerciseCount} exercices existent déjà, ignoré.`);
    }

    // --- Annales ---
    const annaleCount = await Annale.countDocuments();
    if (annaleCount === 0) {
      await Annale.insertMany(annalesData);
      console.log(`${annalesData.length} annales insérées.`);
    } else {
      console.log(`${annaleCount} annales existent déjà, ignoré.`);
    }

    console.log("Seed terminé avec succès !");
  } catch (error) {
    console.error("Erreur lors du seed:", error.message);
    throw error;
  }
}

// Allow running standalone or as a module
if (require.main === module) {
  seed()
    .then(() => {
      mongoose.connection.close();
      process.exit(0);
    })
    .catch(() => {
      mongoose.connection.close();
      process.exit(1);
    });
}

module.exports = seed;
