export const CORE_THEMES = ["default", "komanda", "alacarte", "cobalt"] as const;

export type CoreTheme = (typeof CORE_THEMES)[number];