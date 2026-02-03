import { useState, useEffect, useRef } from "react";
import { Copy, Check, Wand2, ShieldX, Lightbulb, Languages } from "lucide-react";
import { toast } from "sonner";
import { TranslatableText } from "@/components/TranslatableText";
import { translateTextEnToZh } from "@/lib/translate";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PromptOutputProps {
  positivePrompt: string;
  negativePrompt: string;
}

type PreviewType = "positive" | "negative" | null;

export function PromptOutput({ positivePrompt, negativePrompt }: PromptOutputProps) {
  const [copiedPositive, setCopiedPositive] = useState(false);
  const [copiedNegative, setCopiedNegative] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewType, setPreviewType] = useState<PreviewType>(null);
  const [previewZh, setPreviewZh] = useState("");
  const [previewLoading, setPreviewLoading] = useState(false);
  const [copiedZh, setCopiedZh] = useState(false);
  const copyTimeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => copyTimeoutsRef.current.forEach((t) => clearTimeout(t));
  }, []);

  const openPreview = (type: "positive" | "negative") => {
    setPreviewType(type);
    setPreviewOpen(true);
    setPreviewLoading(true);
    setPreviewZh("");
  };

  // 預覽中文：非同步翻譯，關閉彈窗或切換類型時忽略過期結果，避免 setState 在卸載後執行
  useEffect(() => {
    if (!previewOpen || !previewType) return;
    let cancelled = false;
    const text = previewType === "positive" ? positivePrompt : negativePrompt;
    translateTextEnToZh(text).then((zh) => {
      if (!cancelled) {
        setPreviewZh(zh);
        setPreviewLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [previewOpen, previewType, positivePrompt, negativePrompt]);

  const handleCopyZh = async () => {
    if (!previewZh) return;
    try {
      await navigator.clipboard.writeText(previewZh);
      setCopiedZh(true);
      const t = setTimeout(() => setCopiedZh(false), 2000);
      copyTimeoutsRef.current.push(t);
      toast.success("已複製中文到剪貼簿", {
        style: {
          background: "hsl(220 15% 13%)",
          border: "1px solid hsl(43 74% 55% / 0.3)",
          color: "hsl(45 30% 96%)",
        },
      });
    } catch {
      toast.error("複製失敗");
    }
  };

  const handleCopy = async (text: string, type: 'positive' | 'negative') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'positive') {
        setCopiedPositive(true);
        const t = setTimeout(() => setCopiedPositive(false), 2000);
        copyTimeoutsRef.current.push(t);
      } else {
        setCopiedNegative(true);
        const t = setTimeout(() => setCopiedNegative(false), 2000);
        copyTimeoutsRef.current.push(t);
      }
      toast.success('已複製到剪貼簿！', {
        style: {
          background: 'hsl(220 15% 13%)',
          border: '1px solid hsl(43 74% 55% / 0.3)',
          color: 'hsl(45 30% 96%)',
        },
      });
    } catch {
      toast.error('複製失敗，請手動複製');
    }
  };

  return (
    <div className="card-elevated p-7 animate-fade-in sticky top-24">
      <h2 className="section-title">
        <span>即時輸出</span>
      </h2>

      <p className="text-sm text-muted-foreground mb-6">
        複製以下 Prompt 到 Runway / Luma 等平台生成影片
      </p>

      {/* Positive Prompt */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Wand2 className="w-4 h-4 text-gold" />
            正向 Prompt
          </h3>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => openPreview("positive")}
              className="p-1.5 rounded-md text-muted-foreground hover:text-gold hover:bg-muted/50 transition-colors"
              title="預覽中文"
              aria-label="預覽中文"
            >
              <Languages className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleCopy(positivePrompt, 'positive')}
              className="btn-copy text-sm"
            >
              {copiedPositive ? (
                <>
                  <Check className="w-4 h-4" />
                  已複製
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  一鍵複製
                </>
              )}
            </button>
          </div>
        </div>
        <div className="output-box max-h-[280px] overflow-y-auto">
          <p className="whitespace-pre-wrap break-words text-foreground/90 leading-relaxed">
            <TranslatableText text={positivePrompt} />
          </p>
        </div>
      </div>

      {/* Negative Prompt */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
            <ShieldX className="w-4 h-4 text-destructive" />
            Negative Prompt
          </h3>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => openPreview("negative")}
              className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-muted/50 transition-colors"
              title="預覽中文"
              aria-label="預覽中文"
            >
              <Languages className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleCopy(negativePrompt, 'negative')}
              className="btn-copy text-sm"
            >
              {copiedNegative ? (
                <>
                  <Check className="w-4 h-4" />
                  已複製
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  一鍵複製
                </>
              )}
            </button>
          </div>
        </div>
        <div className="output-box max-h-[150px] overflow-y-auto">
          <p className="whitespace-pre-wrap break-words text-destructive/80 leading-relaxed">
            <TranslatableText text={negativePrompt} />
          </p>
        </div>
      </div>

      {/* 預覽中文 Dialog：中英對照 + 複製中文 */}
      <Dialog open={previewOpen} onOpenChange={(open) => { setPreviewOpen(open); if (!open) setCopiedZh(false); }}>
        <DialogContent className="max-w-xl max-h-[85vh] flex flex-col gap-4">
          <DialogHeader className="flex flex-row items-center justify-between space-y-0 pr-8">
            <DialogTitle>
              {previewType === "positive" ? "正向 Prompt · 中英對照" : "Negative Prompt · 中英對照"}
            </DialogTitle>
            {!previewLoading && previewZh && (
              <button
                type="button"
                onClick={handleCopyZh}
                className="btn-copy text-sm shrink-0"
              >
                {copiedZh ? (
                  <>
                    <Check className="w-4 h-4" />
                    已複製中文
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    複製中文
                  </>
                )}
              </button>
            )}
          </DialogHeader>
          <div className="flex-1 overflow-y-auto space-y-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1.5">英文原文</p>
              <div className="rounded-lg border bg-muted/20 p-3 text-sm leading-relaxed">
                <p className="whitespace-pre-wrap break-words text-foreground/90">
                  {previewType === "positive" ? positivePrompt : negativePrompt}
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1.5">中文翻譯</p>
              <div className="rounded-lg border bg-muted/30 p-3 text-sm leading-relaxed">
                {previewLoading ? (
                  <p className="text-muted-foreground">翻譯中…</p>
                ) : (
                  <p className="whitespace-pre-wrap break-words">{previewZh}</p>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Tips */}
      <div className="p-5 rounded-xl border border-gold/20" style={{ background: 'hsl(43 50% 20% / 0.15)' }}>
        <h4 className="flex items-center gap-2 text-sm font-bold text-gold mb-3">
          <Lightbulb className="w-4 h-4" />
          使用提示
        </h4>
        <ul className="text-xs text-muted-foreground space-y-2 leading-relaxed">
          <li className="flex items-start gap-2">
            <span className="text-gold">•</span>
            滑鼠移到英文單字可看翻譯；點 🌐 可預覽整段中文
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gold">•</span>
            先上傳靜態圖片，再貼上 Prompt
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gold">•</span>
            建議使用 6 秒片長，穩定度最佳
          </li>
          <li className="flex items-start gap-2">
            <span className="text-gold">•</span>
            如果生成結果不穩，試著降低運動幅度
          </li>
        </ul>
      </div>
    </div>
  );
}
