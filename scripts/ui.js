/* ==========================
   UI MODULE
   Handles rendering and form interactions
   ========================== */

import { state, addBook, updateBook, deleteBook } from './state.js';
import { 
  validateTitle, 
  validateAuthor, 
  validatePages, 
  validateTag, 
  validateDate 
} from './validators.js';
import { compileRegex, highlight } from './search.js';

/* ==== DOM Elements ==== */
const tableBody = document.querySelector('#table-records tbody');
const totalBooksEl = document.querySelector('#total-books');
const totalPagesEl = document.querySelector('#total-pages');
const topTagEl = document.querySelector('#top-tag');
const capMessageEl = document.querySelector('#cap-message'); // ARIA live message

const form = document.querySelector('#book-form');
const titleInput = document.querySelector('#title');
const authorInput = document.querySelector('#author');
const pagesInput = document.querySelector('#pages');
const tagInput = document.querySelector('#tag');
const dateInput = document.querySelector('#dateAdded');
const searchInput = document.querySelector('#search-input');

/* ==== Cap / Target Config ==== */
const MAX_PAGES = 1000; // example limit, can later be configurable

/* ==== Default Form Submit (Add Book) ==== */
const defaultFormSubmit = (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const pages = pagesInput.value.trim();
  const tag = tagInput.value.trim();
  const date = dateInput.value;

  // VALIDATION
  if (!validateTitle(title)) { alert("Invalid Title"); return; }
  if (!validateAuthor(author)) { alert("Invalid Author"); return; }
  if (!validatePages(pages)) { alert("Pages must be a positive number"); return; }
  if (!validateTag(tag)) { alert("Tag must contain letters only"); return; }
  if (!validateDate(date)) { alert("Invalid date format (YYYY-MM-DD)"); return; }

  const newBook = {
    id: `book_${Date.now()}`,
    title,
    author,
    pages: Number(pages),
    tag,
    dateAdded: date,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  addBook(newBook);
  renderBooks();
  form.reset();
};

form.addEventListener('submit', defaultFormSubmit);

/* ==== Render Books in Table ==== */
export const renderBooks = () => {
  tableBody.innerHTML = '';

  const searchValue = searchInput.value.trim();
  const regex = compileRegex(searchValue);

  let hasResults = false;

  state.books.forEach(book => {
    // If search exists, filter results
    if (regex) {
      const searchableText = `${book.title} ${book.author} ${book.tag}`;
      if (!regex.test(searchableText)) return;
    }

    hasResults = true;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td data-label="ID">${book.id}</td>
      <td data-label="Title">${highlight(book.title, regex)}</td>
      <td data-label="Author">${highlight(book.author, regex)}</td>
      <td data-label="Pages">${book.pages}</td>
      <td data-label="Tag">${highlight(book.tag, regex)}</td>
      <td data-label="Date Added">${book.dateAdded}</td>
      <td data-label="Actions">
        <button class="edit-btn" data-id="${book.id}">Edit</button>
        <button class="delete-btn" data-id="${book.id}">Delete</button>
      </td>`;
    tableBody.appendChild(row);
  });

  // Show "No results" row if nothing matches search
  if (!hasResults) {
    const row = document.createElement('tr');
    row.classList.add('no-results');
    row.innerHTML = `<td colspan="7">No matching books found.</td>`;
    tableBody.appendChild(row);
  }

  updateStats();
};

/* ==== Update Statistics + Cap/Target ==== */
function updateStats(books = state.books) {
  const totalBooks = books.length;
  const totalPages = books.reduce((sum, b) => sum + Number(b.pages), 0);

  totalBooksEl.textContent = totalBooks;
  totalPagesEl.textContent = totalPages;

  // Top tag calculation
  const tagCounts = {};
  books.forEach(b => tagCounts[b.tag] = (tagCounts[b.tag] || 0) + 1);
  const topTag = Object.keys(tagCounts).reduce((a, b) => tagCounts[a] > tagCounts[b] ? a : b, 'N/A');
  topTagEl.textContent = books.length > 0 ? topTag : 'N/A';

  // Cap / Target Logic with ARIA live
  if (totalPages < MAX_PAGES) {
    const remaining = MAX_PAGES - totalPages;
    capMessageEl.setAttribute('aria-live', 'polite'); // polite announcement
    capMessageEl.textContent = `You have ${remaining} pages remaining before hitting your limit.`;
  } else {
    const over = totalPages - MAX_PAGES;
    capMessageEl.setAttribute('aria-live', 'assertive'); // assertive for overage
    capMessageEl.textContent = `Warning! You have exceeded the page limit by ${over} pages!`;
  }
}

/* ==== Handle Edit/Delete Buttons ==== */
tableBody.addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  // DELETE
  if (e.target.classList.contains('delete-btn')) {
    if (confirm('Are you sure you want to delete this book?')) {
      deleteBook(id);
      renderBooks();
    }
  }

  // EDIT
  if (e.target.classList.contains('edit-btn')) {
    const book = state.books.find(b => b.id === id);
    if (!book) return;

    // Populate form
    titleInput.value = book.title;
    authorInput.value = book.author;
    pagesInput.value = book.pages;
    tagInput.value = book.tag;
    dateInput.value = book.dateAdded;

    // Switch form to edit mode
    form.onsubmit = (event) => {
      event.preventDefault();
      updateBook(id, {
        title: titleInput.value.trim(),
        author: authorInput.value.trim(),
        pages: Number(pagesInput.value),
        tag: tagInput.value.trim(),
        dateAdded: dateInput.value
      });
      renderBooks();
      form.reset();
      form.onsubmit = defaultFormSubmit; // Restore add mode
    };
  }
});

/* ==== Live Search ==== */
searchInput.addEventListener('input', renderBooks);

/* ==== Initial Render on Page Load ==== */
renderBooks();