// Project configuration — single source for format/brand/output choices.
export type VideoFormat = "9:16" | "16:9" | "1:1" | "4:5";
export interface BrandKit { colours: string[]; displayFont: string; bodyFont: string; logo?: string; }
export interface ProjectConfig {
  name: string; format: VideoFormat; width: number; height: number; fps: number;
  preset: "travel-vlog" | "energetic-pop" | "editorial-explainer" | "corporate-explainer";
  language: string; brand: BrandKit;
  automation: "full"; approval: "ai-director+human";
  renderEngine: "remotion"; outputs: ("mp4" | "source-project")[];
}
