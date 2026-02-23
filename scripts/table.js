
    /* =============================================
       TABLE EVENT DELEGATION
    ============================================= */
    document.getElementById('records-tbody').addEventListener('click', (e) => {
      const id = e.target.dataset.id;
      if (!id) return;
      if (e.target.classList.contains('delete-btn')) {
        if (confirm('Delete this book from your vault?')) {
          deleteBook(id);
          render();
          toast('🗑 Book deleted.');
        }
      }
      if (e.target.classList.contains('edit-btn')) startEdit(id);
    });

    /* =============================================
       SEARCH
    ============================================= */
    document.getElementById('search-input').addEventListener('input', renderRecords);
