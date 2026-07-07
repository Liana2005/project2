const Book = require("../models/book.model");

const getAllBooks = (userId) => {
  return Book.find({ user: userId });
};

const getBookById = (id) => {
  return Book.findById(id);
};

const createBook = (data) => {
  return Book.create(data);
};

const updateBook = (id, data) => {
  return Book.findByIdAndUpdate(id, data, {
    new: true,
  });
};

const deleteBook = (id) => {
  return Book.findByIdAndDelete(id);
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};