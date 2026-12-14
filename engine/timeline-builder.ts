// Master timeline: layers are the single source of truth for the render.
export type LayerType = "text"|"image"|"video"|"character"|"lottie"|"3d"|"chart"|"audio";
export interface Layer { id: string; type: LayerType; start: number; end: number;
  z: number; props: Record<string, unknown>; }
export interface Scene { id: string; start: number; end: number; layers: Layer[];
  transitionIn?: "whip-pan"|"shape-wipe"|"zoom-through"|"cut"; }
export interface MasterTimeline { project: string; fps: number; width: number;
  height: number; duration: number; scenes: Scene[]; }
export function validateTimeline(t: MasterTimeline): string[] {
  const errs: string[] = [];
  for (const s of t.scenes) if (s.end <= s.start) errs.push(`scene ${s.id}: end<=start`);
  return errs;
}
