# Book & Notes Vault

## 📖 Theme
**Book & Notes Vault** – a responsive app to manage your book catalog with pages, tags, and search functionality.

---

## 🚀 Features
- Add/Edit/Delete books with unique IDs and timestamps
- Live regex search with safe compiler
- Highlights matches using `<mark>`
- Dashboard stats: total books, total pages, top tag
- Mobile-first responsive layout (table → card view)
- Form validation using regex:
  - Title: no leading/trailing spaces
  - Author: letters only
  - Pages: positive number
  - Tag: letters only
  - Date: YYYY-MM-DD format
- Data persistence with localStorage
- Keyboard accessible & screen-reader friendly
- Optional: JSON import/export

---

## 🧩 Regex Catalog
| Field | Regex | Example |
|-------|-------|---------|
| Title/Author | `/^\S(?:.*\S)?$/` | `"Harry Potter"` |
| Pages | `/^(0|[1-9]\d*)(\.\d{1,2})?$/` | `123` |
| Tag | `/^[A-Za-z]+(?:[ -][A-Za-z]+)*$/` | `"Fiction"` |
| Date | `/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/` | `2024-11-05` |
| Advanced | `/\b(\w+)\s+\1\b/` | `"Harry Harry"` (detect duplicate words) |

---

## 🎹 Keyboard Map / Accessibility
- Tab through inputs, buttons, and table actions
- Skip link jumps directly to main content
- ARIA live regions announce stats updates
- Form labels properly bound to inputs
- Mobile cards have `data-label` for screen readers

---

