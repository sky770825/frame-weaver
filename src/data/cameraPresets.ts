export interface CameraPreset {
  id: string;
  name: string;
  category: string;
  difficulty: '超穩' | '穩' | '進階';
  prompt: string;
  description?: string;
}

export const cameraPresets: CameraPreset[] = [
  {
    id: "aerial_topdown_descent",
    name: "上帝視角垂直下降",
    category: "Aerial/Drone",
    difficulty: "超穩",
    prompt: "Camera starts from a high aerial top-down view. Slowly descending vertically toward the center of the frame. No rotation, no tilt, no sideways movement.",
    description: "高空俯視垂直下降，最穩定的運鏡之一"
  },
  {
    id: "aerial_topdown_rise",
    name: "俯視垂直上升",
    category: "Aerial/Drone",
    difficulty: "超穩",
    prompt: "Camera starts near the subject from above. Slowly ascending vertically to reveal the surrounding environment. No rotation, no tilt, stable horizon.",
    description: "從主體往外揭露環境"
  },
  {
    id: "aerial_forward_push",
    name: "高空前推飛行",
    category: "Aerial/Drone",
    difficulty: "超穩",
    prompt: "Camera starts wide and slightly elevated. Smooth slow push forward toward the main subject. Stable horizon, no rotation.",
    description: "從遠處滑進主體，入口/門面超好用"
  },
  {
    id: "aerial_backward_pull",
    name: "高空後拉揭露",
    category: "Aerial/Drone",
    difficulty: "穩",
    prompt: "Camera begins near the subject. Slow smooth pull back to reveal the environment. No rotation, no sudden speed change.",
    description: "從近到遠拉出規模感"
  },
  {
    id: "aerial_lateral_strafe",
    name: "高空橫移",
    category: "Aerial/Drone",
    difficulty: "穩",
    prompt: "Camera moves laterally at elevation, sliding left to right or right to left. Stable altitude, no rotation, smooth parallax effect.",
    description: "左右滑移做地景視差"
  },
  {
    id: "drone_orbit_wide",
    name: "遠距離空中環繞",
    category: "Aerial/Drone",
    difficulty: "進階",
    prompt: "Very subtle orbit around the subject at wide distance. Extremely slow speed, minimal parallax. No distortion, stable horizon.",
    description: "慢、遠、視差小（熱門但較易翻）"
  },
  {
    id: "fpv_low_fly",
    name: "貼地低空滑行",
    category: "Aerial/Drone",
    difficulty: "穩",
    prompt: "Low altitude forward flight close to ground level. Slow steady speed, stable horizon, no rotation. Smooth gliding motion.",
    description: "貼地前進，走道/玄關適用"
  },
  {
    id: "interior_doorway_pushin",
    name: "玄關推進",
    category: "Interior Walkthrough",
    difficulty: "超穩",
    prompt: "Camera starts at the doorway. Smooth slow push forward into the room, keeping straight lines stable. No rotation, stable horizon.",
    description: "從門口推進客廳，室內爆款"
  },
  {
    id: "interior_hallway_glide",
    name: "走道滑行",
    category: "Interior Walkthrough",
    difficulty: "超穩",
    prompt: "Low-angle forward glide through the hallway at waist height. Smooth stabilized motion, no rotation, no tilt.",
    description: "低速穩定前進，維持水平線"
  },
  {
    id: "interior_room_reveal",
    name: "跨房揭露",
    category: "Interior Walkthrough",
    difficulty: "穩",
    prompt: "Camera pushes forward from one room into another, revealing the connected space. Single direction movement, no rotation, stable framing.",
    description: "從客廳推到餐廳/廚房"
  },
  {
    id: "lateral_slider",
    name: "橫移滑軌",
    category: "Cinematic Basics",
    difficulty: "超穩",
    prompt: "Smooth lateral camera slide left to right at constant speed. No rotation, no zoom, stable horizon.",
    description: "左右平移展示尺度"
  },
  {
    id: "corner_peek_reveal",
    name: "轉角偷看式揭露",
    category: "Interior Walkthrough",
    difficulty: "穩",
    prompt: "Very subtle lateral movement combined with gentle forward push, as if peeking around a corner. Minimal rotation, stable framing.",
    description: "輕微側移＋前推（不做旋轉）"
  },
  {
    id: "dolly_in",
    name: "推近",
    category: "Cinematic Basics",
    difficulty: "超穩",
    prompt: "Slow smooth dolly in toward the subject. No rotation, stable framing, gradual approach.",
    description: "慢推近主體，強調質感/細節"
  },
  {
    id: "dolly_out",
    name: "拉遠",
    category: "Cinematic Basics",
    difficulty: "超穩",
    prompt: "Slow smooth dolly out to reveal more space. No rotation, stable framing, gradual retreat.",
    description: "慢拉遠揭露空間/格局"
  },
  {
    id: "crane_up",
    name: "升起",
    category: "Cinematic Basics",
    difficulty: "穩",
    prompt: "Smooth vertical crane movement upward. Slow speed, no rotation, stable horizon. Reveals more of the scene from elevated position.",
    description: "垂直上升（室內要非常慢）"
  },
  {
    id: "crane_down",
    name: "下降",
    category: "Cinematic Basics",
    difficulty: "穩",
    prompt: "Smooth vertical crane movement downward. Slow speed, no rotation, stable horizon. Descending reveal.",
    description: "垂直下降"
  },
  {
    id: "pan_horizontal",
    name: "水平搖鏡",
    category: "Cinematic Basics",
    difficulty: "超穩",
    prompt: "Smooth horizontal pan from left to right or right to left. Camera stays in place, only rotates horizontally. No zoom, no tilt.",
    description: "只做水平，不要同時 zoom"
  },
  {
    id: "orbit_close_slow",
    name: "近距離環繞",
    category: "Advanced",
    difficulty: "進階",
    prompt: "Very slow orbit around the subject at close distance. Minimal rotation speed, stable focus on subject. High risk of distortion.",
    description: "最容易崩（人臉/文字/直線慎用）"
  }
];

export const categories = [
  { id: 'all', name: '全部' },
  { id: 'Aerial/Drone', name: '空拍/無人機' },
  { id: 'Interior Walkthrough', name: '室內動線' },
  { id: 'Cinematic Basics', name: '電影基礎' },
  { id: 'Advanced', name: '進階特效' }
];
