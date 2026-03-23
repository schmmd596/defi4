const router = require("express").Router();
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");
const upload = require("../middleware/upload");
const ctrl = require("../controllers/admin.controller");

// All routes require authentication + admin role
router.use(auth, admin);

// Stats
router.get("/stats", ctrl.getStats);

// Users
router.get("/users", ctrl.getUsers);
router.post("/users", ctrl.createUser);
router.put("/users/:id", ctrl.updateUser);
router.delete("/users/:id", ctrl.deleteUser);

// Courses
const courseUpload = upload.fields([{ name: "summaryFile", maxCount: 1 }]);

router.get("/courses", ctrl.getCourses);
router.post("/courses", courseUpload, ctrl.createCourse);
router.put("/courses/:id", courseUpload, ctrl.updateCourse);
router.delete("/courses/:id", ctrl.deleteCourse);

// Exercises
const exerciseUpload = upload.fields([
  { name: "questionFile", maxCount: 1 },
  { name: "correctionFile", maxCount: 1 },
]);

router.get("/exercises", ctrl.getExercises);
router.post("/exercises", exerciseUpload, ctrl.createExercise);
router.put("/exercises/:id", exerciseUpload, ctrl.updateExercise);
router.delete("/exercises/:id", ctrl.deleteExercise);

// Annales
const annaleUpload = upload.fields([
  { name: "annaleFile", maxCount: 1 },
  { name: "correctionFile", maxCount: 1 },
]);

router.get("/annales", ctrl.getAnnales);
router.post("/annales", annaleUpload, ctrl.createAnnale);
router.put("/annales/:id", annaleUpload, ctrl.updateAnnale);
router.delete("/annales/:id", ctrl.deleteAnnale);

module.exports = router;
