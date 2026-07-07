const habitService = require("../services/habit.service");

const getAllHabits = async (req, res, next) => {
  try {
    const habits = await habitService.getAllHabits(req.user.userId);

    res.status(200).json(habits);
  } catch (error) {
    next(error);
  }
};

const getHabitById = async (req, res, next) => {
  try {
    const habit = await habitService.getHabitById(req.params.id);

    res.status(200).json(habit);
  } catch (error) {
    next(error);
  }
};

const createHabit = async (req, res, next) => {
  try {
    const habit = await habitService.createHabit({
      ...req.body,
      user: req.user.userId,
    });

    res.status(201).json(habit);
  } catch (error) {
    next(error);
  }
};

const updateHabit = async (req, res, next) => {
  try {
    const habit = await habitService.updateHabit(req.params.id, req.body);

    res.status(200).json(habit);
  } catch (error) {
    next(error);
  }
};

const deleteHabit = async (req, res, next) => {
  try {
    await habitService.deleteHabit(req.params.id);

    res.status(200).json({
      message: "Habit deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllHabits,
  getHabitById,
  createHabit,
  updateHabit,
  deleteHabit,
};