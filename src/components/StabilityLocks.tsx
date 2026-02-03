import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Lock, Sparkles, RotateCcw } from "lucide-react";

interface StabilityLocksProps {
  lockComposition: boolean;
  setLockComposition: (v: boolean) => void;
  microMotion: boolean;
  setMicroMotion: (v: boolean) => void;
  noRotation: boolean;
  setNoRotation: (v: boolean) => void;
}

export function StabilityLocks({
  lockComposition,
  setLockComposition,
  microMotion,
  setMicroMotion,
  noRotation,
  setNoRotation,
}: StabilityLocksProps) {
  return (
    <div className="card-elevated p-7 animate-fade-in">
      <h2 className="section-title">
        <span>穩定度鎖定</span>
      </h2>

      <p className="text-sm text-muted-foreground mb-5">
        建議全開以獲得最穩定的生成結果
      </p>

      <div className="space-y-3">
        <div className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-muted/30 border border-transparent hover:border-gold/20">
          <Checkbox
            id="lock-composition"
            checked={lockComposition}
            onCheckedChange={(checked) => setLockComposition(checked === true)}
            className="mt-0.5 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
          />
          <div className="flex-1">
            <Label
              htmlFor="lock-composition"
              className="flex items-center gap-2 text-sm font-semibold cursor-pointer text-foreground"
            >
              <Lock className="w-4 h-4 text-gold" />
              鎖定構圖/物件/文字
            </Label>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              防止畫面元素變形或消失
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-muted/30 border border-transparent hover:border-gold/20">
          <Checkbox
            id="micro-motion"
            checked={microMotion}
            onCheckedChange={(checked) => setMicroMotion(checked === true)}
            className="mt-0.5 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
          />
          <div className="flex-1">
            <Label
              htmlFor="micro-motion"
              className="flex items-center gap-2 text-sm font-semibold cursor-pointer text-foreground"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              只允許微動
            </Label>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              限制為光影/反射/窗簾等細微動態
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-muted/30 border border-transparent hover:border-gold/20">
          <Checkbox
            id="no-rotation"
            checked={noRotation}
            onCheckedChange={(checked) => setNoRotation(checked === true)}
            className="mt-0.5 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
          />
          <div className="flex-1">
            <Label
              htmlFor="no-rotation"
              className="flex items-center gap-2 text-sm font-semibold cursor-pointer text-foreground"
            >
              <RotateCcw className="w-4 h-4 text-gold" />
              禁止旋轉/傾斜
            </Label>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              最重要的穩定設定，避免畫面扭曲
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
