/**
 * 英文 → 繁體中文翻譯模組
 * - 單字：詞彙表 → 快取（含 localStorage）→ API
 * - 整段：快取（含 localStorage）→ 分段 API → 失敗時詞彙表後備
 */

import { glossary } from "./glossary";
import { tokenizeForTranslation } from "./tokenize";
import { buildMyMemoryUrl, fetchTranslation } from "./api";
import { splitIntoChunks } from "./chunk";
import {
  loadWordsFromStorage,
  loadFullFromStorage,
  scheduleSaveWords,
  scheduleSaveFull,
} from "./storage";

// 單字翻譯快取（API 回傳結果），啟動時從 localStorage 預先填入
const wordCache = new Map<string, string>(Object.entries(loadWordsFromStorage()));
// 整段翻譯快取（含分段結果），啟動時從 localStorage 預先填入
const fullTextCache = new Map<string, string>(Object.entries(loadFullFromStorage()));

export type { TranslationToken } from "./tokenize";
export { tokenizeForTranslation } from "./tokenize";

export function getCachedTranslation(word: string): string | undefined {
  const key = word.toLowerCase();
  return glossary[key] ?? wordCache.get(key);
}

/** 單字翻譯：詞彙表 → 快取 → MyMemory API */
export async function translateEnToZh(word: string): Promise<string> {
  const key = word.toLowerCase();
  const fromGlossary = glossary[key];
  if (fromGlossary) return fromGlossary;
  const fromCache = wordCache.get(key);
  if (fromCache) return fromCache;

  try {
    const url = buildMyMemoryUrl(word);
    const res = await fetch(url);
    const data = await res.json();
    const translated =
      data.responseStatus === 200 && data.responseData?.translatedText
        ? data.responseData.translatedText
        : "";
    if (translated) {
      wordCache.set(key, translated);
      scheduleSaveWords(Object.fromEntries(wordCache));
    }
    return translated || word;
  } catch {
    return word;
  }
}

/** 整段翻譯：快取 → 分段 API → 失敗段用詞彙表後備 */
export async function translateTextEnToZh(text: string): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return "";
  const cached = fullTextCache.get(trimmed);
  if (cached) return cached;

  const chunks = splitIntoChunks(trimmed);
  const translatedParts: string[] = [];

  for (const chunk of chunks) {
    const chunkCached = fullTextCache.get(chunk);
    if (chunkCached) {
      translatedParts.push(chunkCached);
      continue;
    }
    const url = buildMyMemoryUrl(chunk);
    const translated = await fetchTranslation(url);
    if (translated) {
      fullTextCache.set(chunk, translated);
      translatedParts.push(translated);
    } else {
      const tokens = tokenizeForTranslation(chunk);
      const fallback = tokens
        .map((t) => (t.isWord ? (getCachedTranslation(t.word) ?? t.word) : t.word))
        .join("");
      translatedParts.push(fallback);
      fullTextCache.set(chunk, fallback);
    }
  }

  const result = translatedParts.join(" ");
  fullTextCache.set(trimmed, result);
  scheduleSaveFull(Object.fromEntries(fullTextCache));
  return result;
}
