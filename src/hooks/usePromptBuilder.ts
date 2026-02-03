import { useState, useMemo, useEffect } from "react";
import { cameraPresets } from "@/data/cameraPresets";
import { STORAGE_KEYS, debouncedSave, loadString } from "@/lib/storage";

const defaultNegative = `No camera rotation, no tilt, no fisheye, no warping, no jitter, no flicker, no text morphing, no melted geometry, no extra objects, no extra limbs, no face distortion, no scene change, no transition.`;

export type PromptBuilderState = {
  sceneType: "外景" | "內景";
  buildingType: string;
  roomType: string;
  lighting: string;
  vibe: string;
  selectedPreset: string;
  duration: number;
  aspectRatio: string;
  lockComposition: boolean;
  microMotion: boolean;
  noRotation: boolean;
  negativeBase: string;
  textProtect: boolean;
  faceProtect: boolean;
};

const defaultState: PromptBuilderState = {
  sceneType: "內景",
  buildingType: "社區外觀",
  roomType: "客廳",
  lighting: "bright natural window light",
  vibe: "modern clean",
  selectedPreset: "interior_doorway_pushin",
  duration: 6,
  aspectRatio: "9:16",
  lockComposition: true,
  microMotion: true,
  noRotation: true,
  negativeBase: defaultNegative,
  textProtect: false,
  faceProtect: false,
};

function loadStoredState(): PromptBuilderState {
  const raw = loadString(STORAGE_KEYS.PROMPT_BUILDER);
  if (!raw) return defaultState;
  try {
    const parsed = JSON.parse(raw) as Partial<PromptBuilderState>;
    return {
      ...defaultState,
      ...parsed,
      duration: typeof parsed.duration === "number" && parsed.duration >= 1 && parsed.duration <= 10 ? parsed.duration : defaultState.duration,
      lockComposition: typeof parsed.lockComposition === "boolean" ? parsed.lockComposition : defaultState.lockComposition,
      microMotion: typeof parsed.microMotion === "boolean" ? parsed.microMotion : defaultState.microMotion,
      noRotation: typeof parsed.noRotation === "boolean" ? parsed.noRotation : defaultState.noRotation,
      textProtect: typeof parsed.textProtect === "boolean" ? parsed.textProtect : defaultState.textProtect,
      faceProtect: typeof parsed.faceProtect === "boolean" ? parsed.faceProtect : defaultState.faceProtect,
    };
  } catch {
    return defaultState;
  }
}

const getInitialState = () => loadStoredState();

export function usePromptBuilder() {
  const saved = useMemo(getInitialState, []);
  // 預先從 localStorage 載入上次狀態，畫面立即顯示
  const [sceneType, setSceneType] = useState<"外景" | "內景">(saved.sceneType);
  const [buildingType, setBuildingType] = useState(saved.buildingType);
  const [roomType, setRoomType] = useState(saved.roomType);
  const [lighting, setLighting] = useState(saved.lighting);
  const [vibe, setVibe] = useState(saved.vibe);
  const [selectedPreset, setSelectedPreset] = useState(saved.selectedPreset);
  const [duration, setDuration] = useState(saved.duration);
  const [aspectRatio, setAspectRatio] = useState(saved.aspectRatio);
  const [lockComposition, setLockComposition] = useState(saved.lockComposition);
  const [microMotion, setMicroMotion] = useState(saved.microMotion);
  const [noRotation, setNoRotation] = useState(saved.noRotation);
  const [negativeBase, setNegativeBase] = useState(saved.negativeBase);
  const [textProtect, setTextProtect] = useState(saved.textProtect);
  const [faceProtect, setFaceProtect] = useState(saved.faceProtect);

  // 狀態變更時暫存到 localStorage（防抖），下次進入即預先顯示
  useEffect(() => {
    const state: PromptBuilderState = {
      sceneType, buildingType, roomType, lighting, vibe,
      selectedPreset, duration, aspectRatio,
      lockComposition, microMotion, noRotation,
      negativeBase, textProtect, faceProtect,
    };
    debouncedSave(STORAGE_KEYS.PROMPT_BUILDER, JSON.stringify(state));
  }, [
    sceneType, buildingType, roomType, lighting, vibe,
    selectedPreset, duration, aspectRatio,
    lockComposition, microMotion, noRotation,
    negativeBase, textProtect, faceProtect,
  ]);

  // Generate Positive Prompt
  const positivePrompt = useMemo(() => {
    const parts: string[] = [];

    // Composition Lock
    if (lockComposition) {
      parts.push("Keep the original image composition exactly the same. All objects, architecture, and text remain unchanged. No new objects appear. No scene transition.");
    }

    // Scene Descriptor
    if (sceneType === "外景") {
      parts.push(`Exterior real estate scene, ${buildingType}, ${vibe}, ${lighting}, realistic.`);
    } else {
      parts.push(`Interior real estate scene, ${roomType}, clean lines, realistic materials, ${lighting}, tidy space.`);
    }

    // Camera Move
    const preset = cameraPresets.find(p => p.id === selectedPreset);
    if (preset) {
      parts.push(preset.prompt);
    }

    // Micro Motion
    if (microMotion) {
      parts.push("Subtle motion only: soft light shimmer, gentle shadow movement, minor reflections. If people exist: minimal breathing and blinking only.");
    }

    // Lighting
    parts.push("Natural and stable exposure. Soft cinematic lighting. No dramatic changes.");

    // Style & Quality
    parts.push("Cinematic, realistic, clean, sharp details, natural colors. Smooth stabilized camera, no jitter.");

    // Output Spec
    parts.push(`Duration ${duration}s, aspect ratio ${aspectRatio}, smooth motion.`);

    return parts.join("\n\n");
  }, [
    sceneType, buildingType, roomType, lighting, vibe,
    selectedPreset, duration, aspectRatio,
    lockComposition, microMotion
  ]);

  // Generate Negative Prompt
  const negativePrompt = useMemo(() => {
    let result = negativeBase;
    
    if (textProtect) {
      result += " No text distortion, no letter shifting, no subtitle artifacts.";
    }
    
    if (faceProtect) {
      result += " No face warping, no skin melting, no eye deformation.";
    }
    
    return result;
  }, [negativeBase, textProtect, faceProtect]);

  return {
    // Scene
    sceneType, setSceneType,
    buildingType, setBuildingType,
    roomType, setRoomType,
    lighting, setLighting,
    vibe, setVibe,
    
    // Camera
    selectedPreset, setSelectedPreset,
    duration, setDuration,
    aspectRatio, setAspectRatio,
    
    // Locks
    lockComposition, setLockComposition,
    microMotion, setMicroMotion,
    noRotation, setNoRotation,
    
    // Negative
    negativeBase, setNegativeBase,
    textProtect, setTextProtect,
    faceProtect, setFaceProtect,
    
    // Output
    positivePrompt,
    negativePrompt,
  };
}
