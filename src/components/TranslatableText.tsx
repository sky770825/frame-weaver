import { useState, useEffect, useMemo } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  tokenizeForTranslation,
  getCachedTranslation,
  translateEnToZh,
} from "@/lib/translate";

function TranslationTooltipContent({ word }: { word: string }) {
  const [translation, setTranslation] = useState<string | null>(
    () => getCachedTranslation(word) ?? null
  );
  const [loading, setLoading] = useState(!getCachedTranslation(word));

  // 非同步翻譯：hover 移開或換字時取消 setState，避免過期結果與卸載後更新
  useEffect(() => {
    const cached = getCachedTranslation(word);
    if (cached) {
      setTranslation(cached);
      setLoading(false);
      return;
    }
    setLoading(true);
    let cancelled = false;
    translateEnToZh(word).then((result) => {
      if (!cancelled) {
        setTranslation(result);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [word]);

  if (loading) return <span className="text-muted-foreground">翻譯中…</span>;
  return <span>{translation ?? word}</span>;
}

interface TranslatableTextProps {
  text: string;
  className?: string;
}

export function TranslatableText({ text, className }: TranslatableTextProps) {
  const tokens = useMemo(() => tokenizeForTranslation(text), [text]);

  return (
    <span className={className}>
      {tokens.map(({ word, isWord }, i) =>
        isWord ? (
          <Tooltip key={`${i}-${word}`} delayDuration={300}>
            <TooltipTrigger asChild>
              <span
                className="cursor-help border-b border-dotted border-muted-foreground/40 hover:border-gold/60 hover:text-foreground transition-colors"
                style={{ marginLeft: 0, marginRight: 0 }}
              >
                {word}
              </span>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-xs">
              <TranslationTooltipContent word={word} />
            </TooltipContent>
          </Tooltip>
        ) : (
          <span key={`${i}-${word}`}>{word}</span>
        )
      )}
    </span>
  );
}
