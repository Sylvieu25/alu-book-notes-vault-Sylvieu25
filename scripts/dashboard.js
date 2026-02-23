 /* =============================================
       STATE
    ============================================= */
    const STORAGE_KEY = 'book-notes-vault';
    const state = { books: [] };
    let MAX_PAGES = 1000;
    let editingId = null;

    const loadState = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        state.books = saved ? JSON.parse(saved) : [];
      } catch { state.books = []; }
    };
    const saveState = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state.books));

    const addBook    = b  => { state.books.push(b); saveState(); };
    const updateBook = (id, fields) => {
      const i = state.books.findIndex(b => b.id === id);
      if (i !== -1) { state.books[i] = { ...state.books[i], ...fields, updatedAt: new Date().toISOString() }; saveState(); }
    };
    const deleteBook = id => { state.books = state.books.filter(b => b.id !== id); saveState(); };

    /* =============================================
       RENDER RECORDS TABLE
    ============================================= */
    const renderRecords = () => {
      const tbody = document.getElementById('records-tbody');
      tbody.innerHTML = '';
      const searchVal = document.getElementById('search-input').value.trim();
      const regex = compileRegex(searchVal);
      let hasResults = false;

      state.books.slice().reverse().forEach(book => {
        if (regex) {
          const text = `${book.title} ${book.author} ${book.tag}`;
          if (!regex.test(text)) return;
        }
        hasResults = true;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td data-label="ID" class="book-id-cell">${escHtml(book.id.replace('book_',''))}</td>
          <td data-label="Title">${highlight(book.title, regex)}</td>
          <td data-label="Author">${highlight(book.author, regex)}</td>
          <td data-label="Pages"><span class="pages-badge">${book.pages}</span></td>
          <td data-label="Tag"><span class="tag-chip">${highlight(book.tag, regex)}</span></td>
          <td data-label="Date Added">${escHtml(book.dateAdded)}</td>
          <td data-label="Actions">
            <button class="btn-edit edit-btn" data-id="${book.id}">✏️ Edit</button>
            <button class="btn-delete delete-btn" data-id="${book.id}">🗑 Delete</button>
          </td>`;
        tbody.appendChild(tr);
      });

      if (!hasResults) {
        const tr = document.createElement('tr');
        tr.classList.add('no-results');
        tr.innerHTML = `<td colspan="7">No matching books found.</td>`;
        tbody.appendChild(tr);
      }
    };

    /* =============================================
       RENDER RECENT (DASHBOARD)
    ============================================= */
    const renderRecent = () => {
      const tbody = document.getElementById('recent-tbody');
      tbody.innerHTML = '';
      const recent = state.books.slice(-5).reverse();
      if (recent.length === 0) {
        tbody.innerHTML = `<tr class="no-results"><td colspan="5">No books yet. Add your first book!</td></tr>`;
        return;
      }
      recent.forEach(book => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${escHtml(book.title)}</td>
          <td>${escHtml(book.author)}</td>
          <td><span class="pages-badge">${book.pages}</span></td>
          <td><span class="tag-chip">${escHtml(book.tag)}</span></td>
          <td>${escHtml(book.dateAdded)}</td>`;
        tbody.appendChild(tr);
      });
    };
 loadState();
    render();