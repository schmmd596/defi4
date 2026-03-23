const router = require("express").Router();
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");
const bookController = require("../controllers/book.controller");

const bookUpload = upload.fields([{ name: "file", maxCount: 1 }]);

router.get("/", auth, bookController.listBooks);
router.post("/", auth, bookUpload, bookController.createBook);
router.delete("/:id", auth, bookController.deleteBook);

module.exports = router;
