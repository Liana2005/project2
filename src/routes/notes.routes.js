const express = require("express");

const noteController = require("../controllers/note.controller");
const auth = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", auth, noteController.getAllNotes);
router.get("/:id", auth, noteController.getNoteById);
router.post("/", auth, noteController.createNote);
router.put("/:id", auth, noteController.updateNote);
router.delete("/:id", auth, noteController.deleteNote);

module.exports = router;