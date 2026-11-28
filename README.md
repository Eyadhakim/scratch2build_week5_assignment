# Scratch2build Week #5 - Assignment #5

Persistent LocalStorage Data Manager: build the storage layer of a ready-made Activity Tracker with vanilla JavaScript as part of the scratch2build program (Week 5, Milestone 2).

> **Deadline:** Thursday, 11:59 PM EET · **Deliverable:** feature-branch Pull Request + 1 peer code review

## Features
Once you implement `js/storageManager.js`, the app will:
- Create, read, update and delete activity records
- Keep data after a page reload using `localStorage`
- Recover safely from empty or corrupted storage
- Export records as JSON and import them with validation

## Tech Stack
HTML5 · CSS3 · JavaScript (ES6+ Modules) · Web Storage API · Git & GitHub

## Project Structure
- `index.html` — page structure (pre-built, do not edit)
- `styles.css` — styles and responsive layout (pre-built, do not edit)
- `js/app.js` — UI event listeners (pre-built, do not edit)
- `js/storageManager.js` — **the only file you edit**
- `.github/PULL_REQUEST_TEMPLATE.md` — template used for every Pull Request

## Run Locally
1. **Fork** this repository on GitHub.
2. Clone your fork and create your branch **before** writing any code:

   ```bash
   git clone https://github.com/<your-username>/scratch2build_week5_assignment.git
   cd scratch2build_week5_assignment
   git checkout -b feature/yourname-storage-manager
   code .
   ```

3. Right-click `index.html` → **Open with Live Server**. Opening the file by double-click will not work, because ES modules are blocked on `file://`.

## Your Task
Implement the **7 exported functions** in `js/storageManager.js`. Use the storage key `"s2b_w5_activity_records"`.

| # | Function | Required behavior |
| --- | --- | --- |
| 1 | `getAllItems()` | Read the key, `JSON.parse()` inside `try/catch`, check `Array.isArray()`. Return `[]` if empty (`null`) or corrupted, with zero console errors. |
| 2 | `createItem({ title, category, status })` | `title` and `category` must be non-empty trimmed strings, otherwise `throw new Error("...")`. Default `status` is `"open"`. Append, save with `JSON.stringify()`, return the new item. |
| 3 | `getItemById(id)` | Return the matching item, or `null`. |
| 4 | `updateItem(id, updates)` | Merge only `title`, `category` and `status`. Save and return the updated item, or `null` if not found. |
| 5 | `deleteItem(id)` | Remove the item and save. Return `true` if deleted, `false` if not found. |
| 6 | `exportJSON()` | Return `JSON.stringify(getAllItems(), null, 2)`. |
| 7 | `importJSON(rawJsonString)` | Parse inside `try/catch`. Accept only a non-empty array where every item has string `id`, `title` and `category`. Save and return `true`. Otherwise return `false` or throw, **without** overwriting existing data. |

### Item Schema

```json
{
  "id": "1732800000000",
  "title": "AI Workshop Registration",
  "category": "Tech",
  "status": "open",
  "createdAt": "2026-11-28T10:00:00.000Z"
}
```

`id` is a string such as `Date.now().toString()`, `status` is `"open"` or `"closed"`, and `createdAt` is `new Date().toISOString()`.

## Verify Before You Push
Open DevTools (`F12` → **Application → Local Storage**).

- [ ] **Persistence:** add 3 records, hard refresh, and all 3 reload.
- [ ] **First visit:** delete `s2b_w5_activity_records`, reload, and an empty list shows with 0 console errors.
- [ ] **Corrupt JSON:** change the stored value to `{broken_json`, reload, and the app recovers.
- [ ] **Import safety:** import `{"wrong": "shape"}` or broken text, and your existing records stay untouched.

## Git Workflow
- `main` is never pushed to directly.
- All work lives on `feature/yourname-storage-manager` with small, descriptive commits.
- Changes reach `main` only through a Pull Request.

```bash
git add js/storageManager.js
git commit -m "feat: implement persistent localStorage CRUD and schema validation"
git push -u origin feature/yourname-storage-manager
```

### Submit
1. Open a Pull Request from your fork's branch to this repository's `main`.
2. Title it `Assignment #5 — [Your Full Name]`.
3. Fill in the template, including the **2-sentence Concept Explanation**.
4. Review a squadmate's PR: **Files changed** → blue **+** next to a line in `storageManager.js` → leave at least **1 constructive inline comment**.

## Squad Capstone Task
In your `squad-[name]-capstone` repository, the Backend & Data Lead opens a PR on branch `feature/database-schema` adding `database/schema.sql`, with inline review from all members. Due **Thursday, 11:59 PM**.

- [ ] Relational `CREATE TABLE` statements (`PK`, `FK`, `NOT NULL`, `UNIQUE`)
- [ ] Sample `INSERT INTO` seed rows
- [ ] At least 3 core `SELECT` queries

## Resources
- [MDN – `Window.localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN – `JSON`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON)
- [JavaScript.info – localStorage & sessionStorage](https://javascript.info/localstorage)
- [JavaScript.info – Error handling with `try...catch`](https://javascript.info/try-catch)
- [Chrome DevTools – View and edit localStorage](https://developer.chrome.com/docs/devtools/storage/localstorage)

## Stuck for More Than 30 Minutes?
1. Read the exact Console error and line number.
2. Check the MDN / JavaScript.info links above.
3. Ping your Squad Pod Lead.
4. Post your snippet and an error screenshot in Discord `#technical-support`.
