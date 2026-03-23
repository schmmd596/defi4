const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const courseController = require("../controllers/course.controller");

// GET /api/courses
router.get("/", auth, courseController.listCourses);

// GET /api/courses/:id
router.get("/:id", auth, courseController.getCourse);

// POST /api/courses/:id/explain
router.post("/:id/explain", auth, courseController.explainCourse);

module.exports = router;
