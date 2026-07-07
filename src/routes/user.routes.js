const express = require("express");

const userController = require("../controllers/user.controller");
const auth = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", auth, userController.getAllUsers);
router.get("/:id", auth, userController.getUserById);
router.put("/:id", auth, userController.updateUser);
router.delete("/:id", auth, userController.deleteUser);

module.exports = router;