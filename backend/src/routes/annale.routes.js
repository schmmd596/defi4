const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const annaleController = require("../controllers/annale.controller");

// GET /api/annales
router.get("/", auth, annaleController.listAnnales);

// GET /api/annales/:id
router.get("/:id", auth, annaleController.getAnnale);

module.exports = router;
