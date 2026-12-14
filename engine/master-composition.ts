// Master Composition Engine orchestrator (skeleton/interfaces).
// Pipeline: analyse -> storyboard -> [gate] -> assets -> [gate] -> timeline
// -> preview render -> [gate] -> QC -> final MP4 + source project.
import type { ProjectConfig } from "./project-config";
import type { MasterTimeline } from "./timeline-builder";
import { ApprovalManager } from "./approval-manager";
export interface RenderReport { duration: number; fps: number; qc: string[];
  outputs: string[]; }
export async function runProject(config: ProjectConfig,
  timeline: MasterTimeline, approvals: ApprovalManager): Promise<RenderReport> {
  if (!approvals.canRenderFinal())
    throw new Error("Human approval gates not all approved");
  // Remotion render controller plugs in here.
  return {duration: timeline.duration, fps: config.fps, qc: [],
    outputs: ["final-video.mp4", "source-project/"]};
}
