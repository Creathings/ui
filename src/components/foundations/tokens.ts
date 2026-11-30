export const colorTokens = [
  "background", "foreground", "card", "popover", "primary", "secondary", "muted", "accent",
  "destructive", "success", "warning", "info", "border", "input", "ring",
] as const;
export const typeScale = [
  { name: "Display", cls: "text-4xl font-bold leading-[1.1]", spec: "36 / 1.1 / 700" },
  { name: "H1", cls: "text-3xl font-semibold", spec: "30 / 1.25 / 600" },
  { name: "H2", cls: "text-2xl font-semibold", spec: "24 / 1.25 / 600" },
  { name: "H3", cls: "text-xl font-semibold", spec: "20 / 1.375 / 600" },
  { name: "H4", cls: "text-lg font-semibold", spec: "18 / 1.375 / 600" },
  { name: "H5", cls: "text-base font-semibold", spec: "16 / 1.375 / 600" },
  { name: "H6", cls: "text-sm font-semibold", spec: "14 / 1.375 / 600" },
  { name: "Body", cls: "text-sm leading-6", spec: "14 / 24 / 400" },
  { name: "Small", cls: "text-[13px] leading-5", spec: "13 / 20 / 400" },
  { name: "Caption", cls: "text-xs", spec: "12 / 16 / 400" },
  { name: "Label", cls: "text-sm font-medium", spec: "14 / 1 / 500" },
  { name: "Code", cls: "font-mono text-[13px]", spec: "13 mono / 400" },
] as const;
export const spacingScale = [1, 2, 3, 4, 6, 8, 12, 16] as const; // multiples of 4px
export const radiusScale = [
  { name: "sm", value: "3px", cls: "rounded-sm" }, { name: "md", value: "5px", cls: "rounded-md" }, { name: "lg", value: "8px", cls: "rounded-lg" },
] as const;
