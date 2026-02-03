/**
 * 翻譯快取持久化：讀取／寫入 localStorage，有筆數上限避免佔滿
 */

import { STORAGE_KEYS, loadString } from "@/lib/storage";

const MAX_WORDS = 400;
const MAX_FULL = 60;

export function loadWordsFromStorage(): Record<string, string> {
  const raw = loadString(STORAGE_KEYS.TRANSLATE_WORDS);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function loadFullFromStorage(): Record<string, string> {
  const raw = loadString(STORAGE_KEYS.TRANSLATE_FULL);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function trimToLimit(obj: Record<string, string>, max: number): Record<string, string> {
  const entries = Object.entries(obj);
  if (entries.length <= max) return obj;
  return Object.fromEntries(entries.slice(-max));
}

let wordsSaveTimer: ReturnType<typeof setTimeout> | null = null;
let fullSaveTimer: ReturnType<typeof setTimeout> | null = null;
const CACHE_DEBOUNCE_MS = 600;

export function scheduleSaveWords(data: Record<string, string>): void {
  if (wordsSaveTimer) clearTimeout(wordsSaveTimer);
  wordsSaveTimer = setTimeout(() => {
    try {
      const trimmed = trimToLimit(data, MAX_WORDS);
      localStorage.setItem(STORAGE_KEYS.TRANSLATE_WORDS, JSON.stringify(trimmed));
    } catch {
      // quota or private mode
    }
    wordsSaveTimer = null;
  }, CACHE_DEBOUNCE_MS);
}

export function scheduleSaveFull(data: Record<string, string>): void {
  if (fullSaveTimer) clearTimeout(fullSaveTimer);
  fullSaveTimer = setTimeout(() => {
    try {
      const trimmed = trimToLimit(data, MAX_FULL);
      localStorage.setItem(STORAGE_KEYS.TRANSLATE_FULL, JSON.stringify(trimmed));
    } catch {
      // quota or private mode
    }
    fullSaveTimer = null;
  }, CACHE_DEBOUNCE_MS);
}
