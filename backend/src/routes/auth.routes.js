const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const auth = require("../middleware/auth");
const authController = require("../controllers/auth.controller");

// POST /api/auth/register
router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Le nom est requis"),
    body("email").isEmail().withMessage("Email invalide"),
    body("password")
      .isLength({ min: 4 })
      .withMessage("Le mot de passe doit contenir au moins 4 caractères"),
    body("serie").isIn(["C", "D"]).withMessage("La série doit être C ou D"),
  ],
  authController.register
);

// POST /api/auth/login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Email invalide"),
    body("password").notEmpty().withMessage("Le mot de passe est requis"),
  ],
  authController.login
);

// GET /api/auth/me
router.get("/me", auth, authController.getMe);

module.exports = router;
