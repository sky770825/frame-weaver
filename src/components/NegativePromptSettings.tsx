import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ShieldAlert, Type, UserCircle } from "lucide-react";

interface NegativePromptSettingsProps {
  negativeBase: string;
  setNegativeBase: (v: string) => void;
  textProtect: boolean;
  setTextProtect: (v: boolean) => void;
  faceProtect: boolean;
  setFaceProtect: (v: boolean) => void;
}

const defaultNegative = `No camera rotation, no tilt, no fisheye, no warping, no jitter, no flicker, no text morphing, no melted geometry, no extra objects, no extra limbs, no face distortion, no scene change, no transition.`;

export function NegativePromptSettings({
  negativeBase,
  setNegativeBase,
  textProtect,
  setTextProtect,
  faceProtect,
  setFaceProtect,
}: NegativePromptSettingsProps) {
  return (
    <div className="card-elevated p-7 animate-fade-in">
      <h2 className="section-title">
        <span>Negative Prompt</span>
      </h2>

      <p className="text-sm text-muted-foreground mb-5">
        防止 AI 生成崩壞的畫面
      </p>

      <div className="space-y-5">
        <div className="space-y-3">
          <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <ShieldAlert className="w-4 h-4 text-gold/70" />
            通用 Negative
          </Label>
          <Textarea
            value={negativeBase}
            onChange={(e) => setNegativeBase(e.target.value)}
            className="luxury-input min-h-[90px] font-mono text-xs resize-none"
            placeholder={defaultNegative}
          />
          <button
            onClick={() => setNegativeBase(defaultNegative)}
            className="text-xs text-gold hover:text-gold-light transition-colors"
          >
            ↺ 重置為預設
          </button>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-muted/30 border border-transparent hover:border-gold/20">
          <Checkbox
            id="text-protect"
            checked={textProtect}
            onCheckedChange={(checked) => setTextProtect(checked === true)}
            className="mt-0.5 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
          />
          <div className="flex-1">
            <Label
              htmlFor="text-protect"
              className="flex items-center gap-2 text-sm font-semibold cursor-pointer text-foreground"
            >
              <Type className="w-4 h-4 text-gold" />
              文字保護增量
            </Label>
            <p className="text-xs text-muted-foreground mt-1">
              畫面有大量文字時啟用
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-muted/30 border border-transparent hover:border-gold/20">
          <Checkbox
            id="face-protect"
            checked={faceProtect}
            onCheckedChange={(checked) => setFaceProtect(checked === true)}
            className="mt-0.5 border-gold/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
          />
          <div className="flex-1">
            <Label
              htmlFor="face-protect"
              className="flex items-center gap-2 text-sm font-semibold cursor-pointer text-foreground"
            >
              <UserCircle className="w-4 h-4 text-gold" />
              人像保護增量
            </Label>
            <p className="text-xs text-muted-foreground mt-1">
              畫面有人臉時啟用
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
