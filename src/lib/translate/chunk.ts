/**
 * 長文分段：MyMemory 單次請求約 500 字元上限，需切段後逐段翻譯再合併
 */

/** 單段建議長度（留餘裕給 URL encoding） */
export const MAX_CHUNK_LEN = 380;

/**
 * 把長文切成多段（盡量在逗號、句號、空格處切），每段不超過 MAX_CHUNK_LEN
 */
export function splitIntoChunks(text: string): string[] {
  if (text.length <= MAX_CHUNK_LEN) return [text];
  const chunks: string[] = [];
  let rest = text;
  while (rest.length > 0) {
    if (rest.length <= MAX_CHUNK_LEN) {
      chunks.push(rest.trim());
      break;
    }
    const slice = rest.slice(0, MAX_CHUNK_LEN);
    const lastComma = slice.lastIndexOf(",");
    const lastPeriod = slice.lastIndexOf(".");
    const lastSpace = slice.lastIndexOf(" ");
    const splitAt = Math.max(lastComma, lastPeriod, lastSpace);
    const cut = splitAt > MAX_CHUNK_LEN / 2 ? splitAt + 1 : MAX_CHUNK_LEN;
    chunks.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  return chunks.filter(Boolean);
}
