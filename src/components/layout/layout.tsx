import * as React from "react";
import * as AR from "@radix-ui/react-aspect-ratio";
import { cn } from "../../lib/utils";

const gaps = { 0: "gap-0", 1: "gap-1", 2: "gap-2", 3: "gap-3", 4: "gap-4", 6: "gap-6", 8: "gap-8" } as const;
export type Gap = keyof typeof gaps;
type DivProps = React.HTMLAttributes<HTMLDivElement>;

const containerSizes = { sm: "max-w-2xl", md: "max-w-4xl", lg: "max-w-6xl", xl: "max-w-7xl" } as const;
export function Container({ size = "lg", className, ...p }: DivProps & { size?: keyof typeof containerSizes }) {
  return <div className={cn("mx-auto w-full px-4 sm:px-6", containerSizes[size], className)} {...p} />;
}

const aligns = { start: "items-start", center: "items-center", end: "items-end", stretch: "items-stretch" } as const;
export function Stack({ gap = 3, align = "stretch", className, ...p }: DivProps & { gap?: Gap; align?: keyof typeof aligns }) {
  return <div className={cn("flex flex-col", gaps[gap], aligns[align], className)} {...p} />;
}

const justifies = { start: "justify-start", center: "justify-center", end: "justify-end", between: "justify-between" } as const;
export function Inline({ gap = 2, align = "center", justify = "start", wrap = true, className, ...p }:
  DivProps & { gap?: Gap; align?: keyof typeof aligns; justify?: keyof typeof justifies; wrap?: boolean }) {
  return <div className={cn("flex", wrap && "flex-wrap", gaps[gap], aligns[align], justifies[justify], className)} {...p} />;
}

const cols = {
  1: "grid-cols-1", 2: "grid-cols-1 sm:grid-cols-2", 3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
} as const;
export function Grid({ cols: c = 2, gap = 4, className, ...p }: DivProps & { cols?: keyof typeof cols; gap?: Gap }) {
  return <div className={cn("grid", cols[c], gaps[gap], className)} {...p} />;
}

export const AspectRatio = AR.Root;
