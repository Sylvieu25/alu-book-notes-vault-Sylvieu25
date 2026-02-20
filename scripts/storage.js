/* ==========================
   STORAGE MODULE
   Handles localStorage persistence
   ========================== */

const KEY = 'book-vault:data';

/**
 * Load books from localStorage
 * @returns {Array} Array of book objects
 */
export const load = () => {
  const data = localStorage.getItem(KEY);
  try {
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error parsing localStorage data:", error);
    return [];
  }
};

/**
 * Save books to localStorage
 * @param {Array} data - Array of book objects
 */
export const save = (data) => {
  localStorage.setItem(KEY, JSON.stringify(data));
};