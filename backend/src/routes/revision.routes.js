const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const revisionController = require("../controllers/revision.controller");

// GET /api/revision
router.get("/", auth, revisionController.getRevisionPlan);

// POST /api/revision
router.post("/", auth, revisionController.addEntry);

// PUT /api/revision/:entryId
router.put("/:entryId", auth, revisionController.updateEntry);

// DELETE /api/revision/:entryId
router.delete("/:entryId", auth, revisionController.deleteEntry);

module.exports = router;
