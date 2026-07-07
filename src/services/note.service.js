const Note = require("../models/note.model");

const getAllNotes = (userId) => {
  return Note.find({ user: userId });
};

const getNoteById = (id) => {
  return Note.findById(id);
};

const createNote = (data) => {
  return Note.create(data);
};

const updateNote = (id, data) => {
  return Note.findByIdAndUpdate(id, data, {
    new: true,
  });
};

const deleteNote = (id) => {
  return Note.findByIdAndDelete(id);
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};