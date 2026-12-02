/**
 * Scratch2Build — Week 5 Assignment #5
 * File: js/app.js (Pre-wired UI Controller — Do not modify)
 */

const formEl = document.getElementById("activity-form");
const formHeadingEl = document.getElementById("form-heading");
const editIdInput = document.getElementById("edit-id");
const titleInput = document.getElementById("title-input");
const categorySelect = document.getElementById("category-select");
const statusSelect = document.getElementById("status-select");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const recordsListEl = document.getElementById("records-list");
const recordCountEl = document.getElementById("record-count");
const exportBtn = document.getElementById("export-btn");
const importBtn = document.getElementById("import-btn");
const jsonIoBox = document.getElementById("json-io-box");
const statusBannerEl = document.getElementById("status-banner");

function showBanner(message, type = "success") {
  statusBannerEl.textContent = message;
  statusBannerEl.className = `status-banner ${type}`;
}

function resetFormMode() {
  editIdInput.value = "";
  formEl.reset();
  formHeadingEl.textContent = "Add New Activity Record";
  submitBtn.textContent = "Save Record";
  cancelEditBtn.classList.add("hidden");
}

function renderRecords() {
  const items = getAllItems();
  recordCountEl.textContent = items.length;

  if (items.length === 0) {
    recordsListEl.innerHTML = `<div class="empty-state">No activity records stored yet. Add one above or import valid JSON.</div>`;
    return;
  }

  recordsListEl.innerHTML = items
    .map(
      (item) => `
      <article class="record-item" data-id="${item.id}">
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <div class="record-meta">
            <span class="badge">${escapeHtml(item.category)}</span>
            <span>Status: <strong>${escapeHtml(item.status)}</strong></span>
            <span>ID: <code>${escapeHtml(item.id)}</code></span>
          </div>
        </div>
        <div class="record-actions">
          <button type="button" class="btn btn-secondary btn-small" data-action="edit" data-id="${item.id}">Edit</button>
          <button type="button" class="btn btn-danger" data-action="delete" data-id="${item.id}">Delete</button>
        </div>
      </article>
    `,
    )
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const payload = {
    title: titleInput.value.trim(),
    category: categorySelect.value,
    status: statusSelect.value,
  };

  try {
    const editingId = editIdInput.value;
    if (editingId) {
      const updated = updateItem(editingId, payload);
      if (!updated) throw new Error("Record could not be found for update.");
      showBanner(`Updated "${updated.title}" successfully.`, "success");
    } else {
      const created = createItem(payload);
      showBanner(`Saved "${created.title}" to localStorage.`, "success");
    }
    resetFormMode();
    renderRecords();
  } catch (err) {
    showBanner(err.message, "error");
  }
});

cancelEditBtn.addEventListener("click", () => {
  resetFormMode();
});

recordsListEl.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;

  if (action === "edit") {
    const record = getItemById(id);
    if (!record) {
      showBanner("Record not found.", "error");
      return;
    }
    editIdInput.value = record.id;
    titleInput.value = record.title;
    categorySelect.value = record.category;
    statusSelect.value = record.status;
    formHeadingEl.textContent = `Editing Record (${record.id})`;
    submitBtn.textContent = "Update Record";
    cancelEditBtn.classList.remove("hidden");
  }

  if (action === "delete") {
    const deleted = deleteItem(id);
    if (deleted) {
      showBanner("Record deleted from localStorage.", "success");
      if (editIdInput.value === id) resetFormMode();
      renderRecords();
    } else {
      showBanner("Failed to delete record.", "error");
    }
  }
});

exportBtn.addEventListener("click", () => {
  try {
    jsonIoBox.value = exportJSON();
    showBanner(
      "Exported current localStorage records as formatted JSON.",
      "success",
    );
  } catch (err) {
    showBanner(err.message, "error");
  }
});

importBtn.addEventListener("click", () => {
  try {
    const imported = importJSON(jsonIoBox.value);
    showBanner(
      `Imported ${imported.length} valid record(s) into localStorage.`,
      "success",
    );
    renderRecords();
  } catch (err) {
    showBanner(`Import rejected: ${err.message}`, "error");
  }
});

// Initial boot render
renderRecords();
