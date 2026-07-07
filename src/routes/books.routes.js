const express = require("express");

const bookController = require("../controllers/book.controller");
const auth = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", auth, bookController.getAllBooks);
router.get("/:id", auth, bookController.getBookById);
router.post("/", auth, bookController.createBook);
router.put("/:id", auth, bookController.updateBook);
router.delete("/:id", auth, bookController.deleteBook);

module.exports = router;