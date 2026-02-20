/* ==========================
   VALIDATORS MODULE
   Regex-based form validation
   ========================== */

/* Title: letters, numbers, spaces, min 2 characters */
export const validateTitle = (title) => {
  const regex = /^[A-Za-z0-9\s]{2,}$/;
  return regex.test(title);
};

/* Author: letters and spaces only */
export const validateAuthor = (author) => {
  const regex = /^[A-Za-z\s]{2,}$/;
  return regex.test(author);
};

/* Pages: must be positive number */
export const validatePages = (pages) => {
  const regex = /^[1-9]\d*$/;
  return regex.test(pages);
};

/* Tag: one word, letters only */
export const validateTag = (tag) => {
  const regex = /^[A-Za-z]+$/;
  return regex.test(tag);
};

/* Date: YYYY-MM-DD format */
export const validateDate = (date) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  return regex.test(date);
};