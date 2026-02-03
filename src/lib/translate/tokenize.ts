/**
 * 將文字拆成「英文單字」與「空白/標點」token，供懸停翻譯與後備翻譯使用
 */

export function isEnglishWord(token: string): boolean {
  return /^[a-zA-Z][a-zA-Z-]*$/.test(token) && token.length > 1;
}

export interface TranslationToken {
  word: string;
  isWord: boolean;
}

/**
 * 把一段文字拆成「可翻譯單字」與「空白/標點」的陣列，保留順序與原始字串
 */
export function tokenizeForTranslation(text: string): TranslationToken[] {
  const tokens: TranslationToken[] = [];
  const re = /([a-zA-Z][a-zA-Z-]*)|([^a-zA-Z]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const [, word, other] = m;
    if (word) tokens.push({ word, isWord: isEnglishWord(word) });
    if (other) tokens.push({ word: other, isWord: false });
  }
  return tokens;
}
