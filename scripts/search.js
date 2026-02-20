/**
 * Filters books array based on search input and highlights matches.
 * @param {Array} books - Array of book objects
 * @param {string} searchValue - User input from search field
 * @returns {Array} - Filtered and highlighted books
 */
export const filterAndHighlightBooks = (books, searchValue) => {
  const regex = compileRegex(searchValue.trim());
  return books
    .filter(book => {
      if (!regex) return true; // No search input, keep all
      const searchableText = `${book.title} ${book.author} ${book.tag}`;
      return regex.test(searchableText);
    })
    .map(book => ({
      ...book,
      title: highlight(book.title, regex),
      author: highlight(book.author, regex),
      tag: highlight(book.tag, regex)
    }));
};