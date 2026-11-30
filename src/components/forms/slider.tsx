import * as React from "react";
import * as S from "@radix-ui/react-slider";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const Slider = React.forwardRef<El<typeof S.Root>, Props<typeof S.Root>>(({ className, ...p }, ref) => {
  const count = (p.value ?? p.defaultValue ?? [0]).length;
  return (
    <S.Root ref={ref} className={cn("relative flex h-5 w-full touch-none select-none items-center", className)} {...p}>
      <S.Track className="relative h-1 grow overflow-hidden rounded-full bg-secondary ring-1 ring-border"><S.Range className="absolute h-full bg-primary" /></S.Track>
      {Array.from({ length: count }, (_, i) => (
        <S.Thumb key={i} aria-label={p["aria-label"] ?? "Value"} className={cn("block size-4 rounded-full border border-primary bg-card disabled:opacity-50", focusRing)} />
      ))}
    </S.Root>
  );
});
Slider.displayName = "Slider";
