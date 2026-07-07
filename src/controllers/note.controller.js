const noteService = require("../services/note.service");

const getAllNotes = async (req, res, next) => {
  try {
    const notes = await noteService.getAllNotes(req.user.userId);

    res.status(200).json(notes);
  } catch (error) {
    next(error);
  }
};

const getNoteById = async (req, res, next) => {
  try {
    const note = await noteService.getNoteById(req.params.id);

    res.status(200).json(note);
  } catch (error) {
    next(error);
  }
};

const createNote = async (req, res, next) => {
  try {
    const note = await noteService.createNote({
      ...req.body,
      user: req.user.userId,
    });

    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
};

const updateNote = async (req, res, next) => {
  try {
    const note = await noteService.updateNote(req.params.id, req.body);

    res.status(200).json(note);
  } catch (error) {
    next(error);
  }
};
const deleteNote = async (req, res, next) => {
  try {
    await noteService.deleteNote(req.params.id);
    res.status(200).json({message: "Note deleted successfully",});
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};