import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Building2, Home, Sun, Sparkles } from "lucide-react";
import { buildingTypes, roomTypes, lightingOptions, vibeOptions } from "@/data/sceneOptions";

interface SceneSettingsProps {
  sceneType: "外景" | "內景";
  setSceneType: (type: "外景" | "內景") => void;
  buildingType: string;
  setBuildingType: (type: string) => void;
  roomType: string;
  setRoomType: (type: string) => void;
  lighting: string;
  setLighting: (light: string) => void;
  vibe: string;
  setVibe: (vibe: string) => void;
}

export function SceneSettings({
  sceneType,
  setSceneType,
  buildingType,
  setBuildingType,
  roomType,
  setRoomType,
  lighting,
  setLighting,
  vibe,
  setVibe,
}: SceneSettingsProps) {
  return (
    <div className="card-elevated p-7 animate-fade-in">
      <h2 className="section-title">
        <span>場景設定</span>
      </h2>

      <div className="space-y-6">
        {/* Scene Type Toggle */}
        <div className="flex items-center justify-between p-5 rounded-xl border border-border" style={{ background: 'hsl(220 15% 9%)' }}>
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-gold" />
            <span className="font-medium text-foreground">外景</span>
          </div>
          <Switch
            checked={sceneType === "內景"}
            onCheckedChange={(checked) => setSceneType(checked ? "內景" : "外景")}
            className="data-[state=checked]:bg-gold"
          />
          <div className="flex items-center gap-3">
            <span className="font-medium text-foreground">內景</span>
            <Home className="w-5 h-5 text-gold" />
          </div>
        </div>

        {/* Building Type (Exterior) */}
        {sceneType === "外景" && (
          <div className="space-y-3 animate-fade-in">
            <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Building2 className="w-4 h-4 text-gold/70" />
              建物類型
            </Label>
            <Select value={buildingType} onValueChange={setBuildingType}>
              <SelectTrigger className="luxury-input w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {buildingTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Room Type (Interior) */}
        {sceneType === "內景" && (
          <div className="space-y-3 animate-fade-in">
            <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Home className="w-4 h-4 text-gold/70" />
              空間類型
            </Label>
            <Select value={roomType} onValueChange={setRoomType}>
              <SelectTrigger className="luxury-input w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {roomTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Lighting */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Sun className="w-4 h-4 text-gold/70" />
            時間/光線
          </Label>
          <Select value={lighting} onValueChange={setLighting}>
            <SelectTrigger className="luxury-input w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {lightingOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Vibe */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Sparkles className="w-4 h-4 text-gold/70" />
            氛圍
          </Label>
          <Select value={vibe} onValueChange={setVibe}>
            <SelectTrigger className="luxury-input w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {vibeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
