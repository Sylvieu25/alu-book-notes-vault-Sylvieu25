/* ==========================
   STATE MODULE
   Holds the current app state
   ========================== */

import { load, save } from './storage.js';

export const state = {
  books: load(), // Load books from localStorage
};

/**
 * Add a new book
 */
export const addBook = (book) => {
  state.books.push(book);
  save(state.books);
};

/**
 * Update existing book by id
 */
export const updateBook = (id, updatedBook) => {
  const index = state.books.findIndex(b => b.id === id);
  if (index !== -1) {
    state.books[index] = { ...state.books[index], ...updatedBook, updatedAt: new Date().toISOString() };
    save(state.books);
  }
};

/**
 * Delete book by id
 */
export const deleteBook = (id) => {
  state.books = state.books.filter(b => b.id !== id);
  save(state.books);
};