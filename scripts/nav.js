
    /* =============================================
       VALIDATORS
    ============================================= */
    const validateTitle  = t => t.length > 0;
    const validateAuthor = a => a.length > 0;
    const validatePages  = p => !isNaN(p) && Number(p) > 0;
    const validateTag    = t => /^[a-zA-Z0-9]+$/.test(t);
    const validateDate   = d => /^\d{4}-\d{2}-\d{2}$/.test(d);

    /* =============================================
       SEARCH / HIGHLIGHT
    ============================================= */
    const compileRegex = (input, flags = 'i') => {
      try { return input ? new RegExp(input, flags) : null; }
      catch { return null; }
    };
    const highlight = (text, regex) => {
      if (!regex) return escHtml(text);
      return escHtml(text).replace(regex, m => `<mark>${m}</mark>`);
    };
    const escHtml = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

    /* =============================================
       TOAST
    ============================================= */
    let toastTimer;
    const toast = (msg, dur = 2800) => {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), dur);
    };

    /* =============================================
       NAVIGATION
    ============================================= */
    const views = { dashboard: 'view-dashboard', records: 'view-records', 'add-form': 'view-add-form' };
    const viewTitles = { dashboard: 'Dashboard', records: 'Book Records', 'add-form': 'Add / Edit Book'};

    const navigate = (viewKey) => {
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      document.getElementById(views[viewKey]).classList.add('active');

      document.querySelectorAll('.nav-item').forEach(n => {
        n.classList.toggle('active', n.dataset.view === viewKey);
      });

      document.getElementById('page-title').textContent = viewTitles[viewKey];

      // Close sidebar on mobile
      document.getElementById('sidebar').classList.remove('open');
    };

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => navigate(item.dataset.view));
    });

    document.getElementById('hamburger').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
    });
