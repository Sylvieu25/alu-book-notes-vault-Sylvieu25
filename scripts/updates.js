
    /* =============================================
       UPDATE STATS
    ============================================= */
    const updateStats = () => {
      const books = state.books;
      const totalBooks = books.length;
      const totalPages = books.reduce((s, b) => s + Number(b.pages), 0);

      document.getElementById('total-books').textContent = totalBooks;
      document.getElementById('total-pages').textContent = totalPages.toLocaleString();
      document.getElementById('topbar-count').textContent = `${totalBooks} book${totalBooks !== 1 ? 's' : ''}`;

      // Top tag
      const tagCounts = {};
      books.forEach(b => tagCounts[b.tag] = (tagCounts[b.tag] || 0) + 1);
      const topTag = Object.keys(tagCounts).length
        ? Object.keys(tagCounts).reduce((a, b) => tagCounts[a] >= tagCounts[b] ? a : b)
        : '—';
      document.getElementById('top-tag').textContent = topTag;

      // Cap progress
      const pct = Math.min((totalPages / MAX_PAGES) * 100, 100);
      const fill = document.getElementById('cap-bar-fill');
      fill.style.width = pct + '%';
      fill.classList.toggle('over', totalPages >= MAX_PAGES);

      // const capMsg = document.getElementById('cap-message');
      // if (totalPages < MAX_PAGES) {
      //   capMsg.textContent = `${(MAX_PAGES - totalPages).toLocaleString()} pages remaining`;
      //   capMsg.style.color = 'var(--text-soft)';
      // } else {
      //   capMsg.textContent = `⚠️ Exceeded by ${(totalPages - MAX_PAGES).toLocaleString()} pages!`;
      //   capMsg.style.color = 'var(--danger)';
      // }
      document.getElementById('max-pages-display').textContent = MAX_PAGES.toLocaleString();
    };

    /* =============================================
       FULL RENDER
    ============================================= */
    const render = () => {
      renderRecords();
      renderRecent();
      updateStats();
    };

    /* =============================================
       FORM LOGIC
    ============================================= */
    const titleInput  = () => document.getElementById('title');
    const authorInput = () => document.getElementById('author');
    const pagesInput  = () => document.getElementById('pages');
    const tagInput    = () => document.getElementById('tag');
    const dateInput   = () => document.getElementById('dateAdded');
    const badge       = () => document.getElementById('form-mode-badge');
    const cancelBtn   = () => document.getElementById('cancel-btn');
    const submitBtn   = () => document.getElementById('submit-btn');

    const resetForm = () => {
      ['title','author','pages','tag','dateAdded'].forEach(id => document.getElementById(id).value = '');
      editingId = null;
      badge().textContent = '➕ Add Mode';
      badge().className = 'form-mode-badge';
      cancelBtn().style.display = 'none';
      submitBtn().textContent = 'Save Book';
    };

    const startEdit = (id) => {
      const book = state.books.find(b => b.id === id);
      if (!book) return;
      navigate('add-form');
      titleInput().value  = book.title;
      authorInput().value = book.author;
      pagesInput().value  = book.pages;
      tagInput().value    = book.tag;
      dateInput().value   = book.dateAdded;
      editingId = id;
      badge().textContent = '✏️ Edit Mode';
      badge().className = 'form-mode-badge edit-mode';
      cancelBtn().style.display = 'inline-block';
      submitBtn().textContent = 'Update Book';
      document.getElementById('title').focus();
    };

    document.getElementById('submit-btn').addEventListener('click', () => {
      const title  = titleInput().value.trim();
      const author = authorInput().value.trim();
      const pages  = pagesInput().value.trim();
      const tag    = tagInput().value.trim();
      const date   = dateInput().value;

      if (!validateTitle(title))  { toast('⚠️ Please enter a valid title.'); titleInput().focus(); return; }
      if (!validateAuthor(author)){ toast('⚠️ Please enter a valid author.'); authorInput().focus(); return; }
      if (!validatePages(pages))  { toast('⚠️ Pages must be a positive number.'); pagesInput().focus(); return; }
      if (!validateTag(tag))      { toast('⚠️ Tag must contain letters/numbers only.'); tagInput().focus(); return; }
      if (!validateDate(date))    { toast('⚠️ Please select a valid date.'); dateInput().focus(); return; }

      if (editingId) {
        updateBook(editingId, { title, author, pages: Number(pages), tag, dateAdded: date });
        toast('✅ Book updated successfully!');
      } else {
        addBook({ id: `book_${Date.now()}`, title, author, pages: Number(pages), tag, dateAdded: date, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
        toast('✅ Book added to vault!');
      }

      resetForm();
      render();
      navigate('records');
    });

    document.getElementById('cancel-btn').addEventListener('click', () => {
      resetForm();
      navigate('records');
    });
