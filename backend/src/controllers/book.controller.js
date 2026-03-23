const Book = require("../models/Book");
const path = require("path");

exports.listBooks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.subject) filter.subject = req.query.subject;

    const books = await Book.find(filter)
      .populate("createdBy", "name email role")
      .sort({ createdAt: -1 });

    res.json({ books });
  } catch (error) {
    next(error);
  }
};

exports.createBook = async (req, res, next) => {
  try {
    const { title, description, subject } = req.body;

    if (!req.files?.file?.[0]) {
      return res.status(400).json({ message: "Le fichier est requis." });
    }

    const uploadedFile = req.files.file[0];
    const ext = path.extname(uploadedFile.originalname).toLowerCase();
    const fileType = ext === ".pdf" ? "pdf" : "image";

    const book = await Book.create({
      title,
      description: description || "",
      subject: subject || "general",
      file: "/uploads/" + uploadedFile.filename,
      fileType,
      createdBy: req.user._id,
    });

    const populated = await Book.findById(book._id).populate(
      "createdBy",
      "name email role"
    );
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Livre introuvable." });
    }

    // Students can only delete their own books, admins can delete any
    if (
      req.user.role !== "admin" &&
      book.createdBy.toString() !== req.user._id.toString()
    ) {
      return res
        .status(403)
        .json({ message: "Vous ne pouvez supprimer que vos propres livres." });
    }

    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Livre supprime avec succes." });
  } catch (error) {
    next(error);
  }
};
