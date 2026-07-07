const Habit = require("../models/habit.model");

const getAllHabits = (userId) => {
  return Habit.find({ user: userId });
};

const getHabitById = (id) => {
  return Habit.findById(id);
};

const createHabit = (data) => {
  return Habit.create(data);
};

const updateHabit = (id, data) => {
  return Habit.findByIdAndUpdate(id, data, {
    new: true,
  });
};

const deleteHabit = (id) => {
  return Habit.findByIdAndDelete(id);
};

module.exports = {
  getAllHabits,
  getHabitById,
  createHabit,
  updateHabit,
  deleteHabit,
};