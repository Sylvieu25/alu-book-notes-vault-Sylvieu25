/* ==========================
   STATE MODULE
   Handles books data + localStorage persistence
   ========================== */

export const state = {
  books: []
};

const STORAGE_KEY = 'book-notes-vault';

/* ==== Load books from localStorage ==== */
export const loadState = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      state.books = JSON.parse(saved);
    } catch {
      state.books = [];
      console.error('Failed to parse localStorage data. Resetting.');
    }
  }
};

/* ==== Save books to localStorage ==== */
export const saveState = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.books));
};

/* ==== Add a new book ==== */
export const addBook = (book) => {
  state.books.push(book);
  saveState();
};

/* ==== Update existing book ==== */
export const updateBook = (id, updatedFields) => {
  const index = state.books.findIndex(b => b.id === id);
  if (index !== -1) {
    state.books[index] = {
      ...state.books[index],
      ...updatedFields,
      updatedAt: new Date().toISOString()
    };
    saveState();
  }
};

/* ==== Delete a book ==== */
export const deleteBook = (id) => {
  state.books = state.books.filter(b => b.id !== id);
  saveState();
};

/* ==== Initialize state on page load ==== */
loadState();