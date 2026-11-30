import * as React from "react";
import * as S from "@radix-ui/react-separator";
import * as SA from "@radix-ui/react-scroll-area";
import { cn } from "../../lib/utils";
import type { El, Props } from "../../lib/types";

export const Separator = React.forwardRef<El<typeof S.Root>, Props<typeof S.Root>>(
  ({ className, orientation = "horizontal", decorative = true, ...p }, ref) => (
    <S.Root ref={ref} orientation={orientation} decorative={decorative}
      className={cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className)} {...p} />
  ),
);
Separator.displayName = "Separator";

/** Separator with an optional centered label. */
export function Divider({ children, className }: { children?: React.ReactNode; className?: string }) {
  if (!children) return <Separator className={className} />;
  return (
    <div role="separator" className={cn("flex items-center gap-3 text-xs text-muted-foreground", className)}>
      <span className="h-px flex-1 bg-border" />{children}<span className="h-px flex-1 bg-border" />
    </div>
  );
}

export const ScrollArea = React.forwardRef<El<typeof SA.Root>, Props<typeof SA.Root>>(
  ({ className, children, ...p }, ref) => (
    <SA.Root ref={ref} className={cn("relative overflow-hidden", className)} {...p}>
      <SA.Viewport className="size-full rounded-[inherit]">{children}</SA.Viewport>
      {(["vertical", "horizontal"] as const).map((o) => (
        <SA.Scrollbar key={o} orientation={o}
          className={cn("flex touch-none select-none p-px", o === "vertical" ? "h-full w-2" : "h-2 flex-col")}>
          <SA.Thumb className="relative flex-1 rounded-full bg-border" />
        </SA.Scrollbar>
      ))}
    </SA.Root>
  ),
);
ScrollArea.displayName = "ScrollArea";
