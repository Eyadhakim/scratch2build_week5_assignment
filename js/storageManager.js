/**
 * Scratch2Build — Week 5 Assignment #5
 * File: js/storageManager.js
 *
 * Storage Key: "s2b_w5_activity_records"
 *
 * Record Schema:
 * {
 *   id: string,        // e.g., "rec_1733150000000"
 *   title: string,     // non-empty trimmed string
 *   category: string,  // non-empty trimmed string
 *   status: string,    // "open" | "in_progress" | "completed"
 *   createdAt: string  // ISO timestamp: new Date().toISOString()
 * }
 */

const STORAGE_KEY = "s2b_w5_activity_records";
const VALID_STATUSES = ["open", "in_progress", "completed"];

/** Returns true if value is a non-empty (after trim) string. */
function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

/** Persists an array of records to localStorage as JSON. */
function saveItems(items) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

/**
 * 1. Read and parse all records from localStorage safely.
 * - If key does not exist (null), return [].
 * - Wrap JSON.parse() in try/catch; if corrupted or not an Array, return [].
 */
function getAllItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    // Corrupted JSON or storage unavailable — fall back to an empty list.
    return [];
  }
}

/**
 * 2. Create a new activity record, append it, and persist to localStorage.
 * - Throws Error if title/category are invalid or status is not allowed.
 * - Returns the newly created record object.
 */
function createItem({ title, category, status = "open" } = {}) {
  if (!isNonEmptyString(title)) {
    throw new Error("createItem(): 'title' must be a non-empty string.");
  }
  if (!isNonEmptyString(category)) {
    throw new Error("createItem(): 'category' must be a non-empty string.");
  }
  if (!VALID_STATUSES.includes(status)) {
    throw new Error(
      `createItem(): 'status' must be one of: ${VALID_STATUSES.join(", ")}.`
    );
  }

  const items = getAllItems();

  // Guarantee a unique id even if two records are created in the same millisecond.
  let stamp = Date.now();
  while (items.some((item) => item && item.id === `rec_${stamp}`)) {
    stamp += 1;
  }

  const record = {
    id: `rec_${stamp}`,
    title: title.trim(),
    category: category.trim(),
    status,
    createdAt: new Date().toISOString(),
  };

  items.push(record);
  saveItems(items);
  return record;
}

/**
 * 3. Find and return a single record matching `id`, or `null` if not found.
 */
function getItemById(id) {
  const found = getAllItems().find((item) => item && item.id === id);
  return found || null;
}

/**
 * 4. Update an existing record by `id` with fields from `updates`.
 * - Returns null if id is not found.
 * - Never overwrites `id` or `createdAt`.
 */
function updateItem(id, updates) {
  const items = getAllItems();
  const index = items.findIndex((item) => item && item.id === id);
  if (index === -1) return null;

  const safeUpdates = updates && typeof updates === "object" ? updates : {};
  const merged = { ...items[index] };

  if ("title" in safeUpdates) {
    if (!isNonEmptyString(safeUpdates.title)) {
      throw new Error("updateItem(): 'title' must be a non-empty string.");
    }
    merged.title = safeUpdates.title.trim();
  }
  if ("category" in safeUpdates) {
    if (!isNonEmptyString(safeUpdates.category)) {
      throw new Error("updateItem(): 'category' must be a non-empty string.");
    }
    merged.category = safeUpdates.category.trim();
  }
  if ("status" in safeUpdates) {
    if (!VALID_STATUSES.includes(safeUpdates.status)) {
      throw new Error(
        `updateItem(): 'status' must be one of: ${VALID_STATUSES.join(", ")}.`
      );
    }
    merged.status = safeUpdates.status;
  }

  // Protected fields always keep their original values.
  merged.id = items[index].id;
  merged.createdAt = items[index].createdAt;

  items[index] = merged;
  saveItems(items);
  return merged;
}

/**
 * 5. Delete a record by `id`.
 * - Returns true if a record was removed, false if id was not found.
 */
function deleteItem(id) {
  const items = getAllItems();
  const remaining = items.filter((item) => !(item && item.id === id));
  if (remaining.length === items.length) return false;

  saveItems(remaining);
  return true;
}

/**
 * 6. Return a formatted (pretty-printed) JSON string of all stored records.
 */
function exportJSON() {
  return JSON.stringify(getAllItems(), null, 2);
}

/**
 * 7. Parse `rawJsonString` and replace stored records ONLY IF valid.
 * - Throws Error WITHOUT modifying existing data if parsing or validation fails.
 * - Returns the imported array on success.
 */
function importJSON(rawJsonString) {
  let parsed;
  try {
    parsed = JSON.parse(rawJsonString);
  } catch (error) {
    throw new Error("importJSON(): input is not valid JSON.");
  }

  if (!Array.isArray(parsed)) {
    throw new Error("importJSON(): JSON must be an array of records.");
  }

  parsed.forEach((item, index) => {
    const isObject = item !== null && typeof item === "object" && !Array.isArray(item);
    if (
      !isObject ||
      !isNonEmptyString(item.id) ||
      !isNonEmptyString(item.title) ||
      !isNonEmptyString(item.category)
    ) {
      throw new Error(
        `importJSON(): record at index ${index} must be an object with non-empty string 'id', 'title', and 'category'.`
      );
    }
  });

  // Only reached when everything is valid, so existing data is never wiped by bad input.
  saveItems(parsed);
  return parsed;
}