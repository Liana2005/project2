const express = require("express");

const habitController = require("../controllers/habit.controller");
const auth = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", auth, habitController.getAllHabits);
router.get("/:id", auth, habitController.getHabitById);
router.post("/", auth, habitController.createHabit);
router.put("/:id", auth, habitController.updateHabit);
router.delete("/:id", auth, habitController.deleteHabit);

module.exports = router;