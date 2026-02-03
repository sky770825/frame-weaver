/**
 * MyMemory 翻譯 API：組 URL、解析回應、透過代理請求（繞過 CORS）
 */

const MYMEMORY_BASE =
  "https://api.mymemory.translated.net/get?langpair=en|zh-TW";

export function buildMyMemoryUrl(text: string): string {
  return `${MYMEMORY_BASE}&q=${encodeURIComponent(text)}`;
}

export function parseMyMemoryResponse(data: unknown): string {
  if (data && typeof data === "object" && "responseData" in data) {
    const rd = (data as { responseData?: { translatedText?: string } }).responseData;
    if (rd?.translatedText) return String(rd.translatedText).trim();
  }
  return "";
}

const PROXIES: ((url: string) => string)[] = [
  (url) => url,
  (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
];

/**
 * 依序嘗試：直接請求 → allorigins 代理 → corsproxy 代理
 */
export async function fetchTranslation(url: string): Promise<string> {
  for (const toUrl of PROXIES) {
    try {
      const res = await fetch(toUrl(url));
      const raw = await res.text();
      if (!raw) continue;
      const data = JSON.parse(raw) as unknown;
      const translated = parseMyMemoryResponse(data);
      if (translated) return translated;
    } catch {
      // 下一種方式
    }
  }
  return "";
}
