/**
 * 本地暫存 key，供表單與翻譯快取使用
 */
export const STORAGE_KEYS = {
  PROMPT_BUILDER: "fw-prompt-builder",
  TRANSLATE_WORDS: "fw-translate-words",
  TRANSLATE_FULL: "fw-translate-full",
} as const;

const DEBOUNCE_MS = 400;

let savePromptBuilderTimer: ReturnType<typeof setTimeout> | null = null;

/** 防抖寫入：避免短時間內多次寫入 */
export function debouncedSave(key: string, value: string): void {
  if (savePromptBuilderTimer) clearTimeout(savePromptBuilderTimer);
  savePromptBuilderTimer = setTimeout(() => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      try {
        localStorage.removeItem(key);
        localStorage.setItem(key, value);
      } catch {
        // quota exceeded or private mode
      }
    }
    savePromptBuilderTimer = null;
  }, DEBOUNCE_MS);
}

export function loadString(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
