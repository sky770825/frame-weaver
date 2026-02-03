import { useState } from "react";
import { cameraPresets, categories, CameraPreset } from "@/data/cameraPresets";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { aspectRatios } from "@/data/sceneOptions";
import { Video, Timer, Maximize, Check } from "lucide-react";

interface CameraPresetGridProps {
  selectedPreset: string;
  setSelectedPreset: (id: string) => void;
  duration: number;
  setDuration: (d: number) => void;
  aspectRatio: string;
  setAspectRatio: (r: string) => void;
}

export function CameraPresetGrid({
  selectedPreset,
  setSelectedPreset,
  duration,
  setDuration,
  aspectRatio,
  setAspectRatio,
}: CameraPresetGridProps) {
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredPresets = categoryFilter === "all"
    ? cameraPresets
    : cameraPresets.filter(p => p.category === categoryFilter);

  const getDifficultyClass = (difficulty: CameraPreset['difficulty']) => {
    switch (difficulty) {
      case '超穩':
        return 'badge-stable';
      case '穩':
        return 'badge-medium';
      case '進階':
        return 'badge-advanced';
      default:
        return '';
    }
  };

  return (
    <div className="card-elevated p-7 animate-fade-in">
      <h2 className="section-title">
        <span>運鏡選擇</span>
      </h2>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategoryFilter(cat.id)}
            className={`category-pill ${categoryFilter === cat.id ? 'active' : ''}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Presets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 max-h-[420px] overflow-y-auto pr-2 scrollbar-thin">
        {filteredPresets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => setSelectedPreset(preset.id)}
            className={`preset-card text-left ${selectedPreset === preset.id ? 'selected' : ''}`}
          >
            <div className="flex items-start justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2.5">
                <Video className="w-4 h-4 text-gold" />
                <span className="font-semibold text-sm text-foreground">{preset.name}</span>
              </div>
              {selectedPreset === preset.id && (
                <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'var(--gradient-gold)' }}>
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
              )}
            </div>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2 leading-relaxed">
              {preset.description}
            </p>
            <div className="flex items-center gap-2.5">
              <span className={getDifficultyClass(preset.difficulty)}>
                {preset.difficulty}
              </span>
              <span className="text-xs text-muted-foreground/70">
                {preset.category}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Duration & Aspect */}
      <div className="space-y-6 pt-6 border-t border-border">
        <div className="space-y-4">
          <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Timer className="w-4 h-4 text-gold/70" />
            片長：<span className="text-gold font-semibold">{duration} 秒</span>
          </Label>
          <Slider
            value={[duration]}
            onValueChange={([v]) => setDuration(v)}
            min={4}
            max={8}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>4s</span>
            <span>8s</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Maximize className="w-4 h-4 text-gold/70" />
            畫面比例
          </Label>
          <Select value={aspectRatio} onValueChange={setAspectRatio}>
            <SelectTrigger className="luxury-input w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {aspectRatios.map((ratio) => (
                <SelectItem key={ratio.value} value={ratio.value}>
                  {ratio.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
