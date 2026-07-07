const express = require("express");

const authRoutes = require("./auth.routes");
const userRoutes = require("./user.routes");
const noteRoutes = require("./notes.routes");
const bookRoutes = require("./books.routes");
const habitRoutes = require("./habits.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/notes", noteRoutes);
router.use("/books", bookRoutes);
router.use("/habits", habitRoutes);

module.exports = router;