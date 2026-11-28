## 📌 Pull Request Information

**Assignment:** Week 5 - Assignment #5: Persistent LocalStorage Data Manager

**Contributor Name:**

**GitHub Username:**

**Branch Name:** `feature/`

## 🎯 Summary of Changes

- Implemented CRUD methods in `js/storageManager.js`
- Added defensive `JSON.parse` / `try-catch` guards and JSON export/import validation

## 🧠 Concept Explanation (Mandatory — 2 Sentences Minimum)

Answer in your own words: **Why** does `localStorage` require `JSON.stringify()` and `JSON.parse()`, and what happens on a user's first visit if you don't handle `null` or corrupted JSON safely?

PRs missing this explanation will receive a **Changes Requested** tag.

1.
2.

## ✅ Verification Checklist

- [ ] Data persists after hard browser refresh (`F5` / `Ctrl+R`)
- [ ] Clearing `localStorage` in DevTools does not throw console errors
- [ ] Invalid JSON import is rejected gracefully without wiping existing data
- [ ] I worked on a `feature/*` branch and did not push directly to `main`.
- [ ] My commits are atomic and have descriptive messages (no vague "update" or "fix").
- [ ] I only edited `js/storageManager.js`.
- [ ] There are no leftover merge conflict markers in any file.
- [ ] I left at least 1 inline review comment on a squadmate's PR.

## 🧪 Testing

Describe how you tested your implementation.

-

## 📸 Screenshots (If Applicable)

Add screenshots or screen recordings demonstrating your work.

## 📝 Additional Notes

Mention any challenges, improvements, or questions related to this submission.
