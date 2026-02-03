import { SceneSettings } from "@/components/SceneSettings";
import { CameraPresetGrid } from "@/components/CameraPresetGrid";
import { StabilityLocks } from "@/components/StabilityLocks";
import { NegativePromptSettings } from "@/components/NegativePromptSettings";
import { PromptOutput } from "@/components/PromptOutput";
import { usePromptBuilder } from "@/hooks/usePromptBuilder";
import { Video, Sparkles } from "lucide-react";

const Index = () => {
  const {
    sceneType, setSceneType,
    buildingType, setBuildingType,
    roomType, setRoomType,
    lighting, setLighting,
    vibe, setVibe,
    selectedPreset, setSelectedPreset,
    duration, setDuration,
    aspectRatio, setAspectRatio,
    lockComposition, setLockComposition,
    microMotion, setMicroMotion,
    noRotation, setNoRotation,
    negativeBase, setNegativeBase,
    textProtect, setTextProtect,
    faceProtect, setFaceProtect,
    positivePrompt,
    negativePrompt,
  } = usePromptBuilder();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-md sticky top-0 z-50" style={{ background: 'hsl(220 15% 8% / 0.9)' }}>
        <div className="container max-w-7xl mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center gold-glow" style={{ background: 'var(--gradient-gold)' }}>
                <Video className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-serif font-bold">
                  <span className="gradient-text">爆款運鏡</span>
                  <span className="text-foreground ml-2">Prompt Builder</span>
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Image → Video · 房產影片專用
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-full bg-gold-subtle border border-gold-subtle">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-sm text-gold-light">支援 Runway / Luma / Kling</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Settings */}
          <div className="lg:col-span-7 space-y-8">
            <SceneSettings
              sceneType={sceneType}
              setSceneType={setSceneType}
              buildingType={buildingType}
              setBuildingType={setBuildingType}
              roomType={roomType}
              setRoomType={setRoomType}
              lighting={lighting}
              setLighting={setLighting}
              vibe={vibe}
              setVibe={setVibe}
            />

            <CameraPresetGrid
              selectedPreset={selectedPreset}
              setSelectedPreset={setSelectedPreset}
              duration={duration}
              setDuration={setDuration}
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <StabilityLocks
                lockComposition={lockComposition}
                setLockComposition={setLockComposition}
                microMotion={microMotion}
                setMicroMotion={setMicroMotion}
                noRotation={noRotation}
                setNoRotation={setNoRotation}
              />

              <NegativePromptSettings
                negativeBase={negativeBase}
                setNegativeBase={setNegativeBase}
                textProtect={textProtect}
                setTextProtect={setTextProtect}
                faceProtect={faceProtect}
                setFaceProtect={setFaceProtect}
              />
            </div>
          </div>

          {/* Right Column - Output */}
          <div className="lg:col-span-5">
            <PromptOutput
              positivePrompt={positivePrompt}
              negativePrompt={negativePrompt}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16">
        <div className="container max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-gold animate-shimmer" />
              <span className="text-sm text-gold-light font-medium">Premium Prompt Generator</span>
              <div className="w-1 h-1 rounded-full bg-gold animate-shimmer" />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              專為房產影片設計的 AI 運鏡 Prompt 產生器 · 參考 Runway & Luma 官方指南
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
