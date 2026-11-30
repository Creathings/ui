import * as React from "react";
import * as P from "@radix-ui/react-progress";
import * as T from "@radix-ui/react-tooltip";
import * as H from "@radix-ui/react-hover-card";
import { cn } from "../../lib/utils";
import { popSurface } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const Progress = React.forwardRef<El<typeof P.Root>, Props<typeof P.Root> & { tone?: "primary" | "success" | "warning" | "destructive" }>(
  ({ className, value = 0, tone = "primary", ...p }, ref) => (
    <P.Root ref={ref} value={value} className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-secondary ring-1 ring-border", className)} {...p}>
      <P.Indicator className={cn("size-full transition-transform motion-reduce:transition-none", { primary: "bg-primary", success: "bg-success", warning: "bg-warning", destructive: "bg-destructive" }[tone])}
        style={{ transform: `translateX(-${100 - (value ?? 0)}%)` }} />
    </P.Root>
  ),
);
Progress.displayName = "Progress";

export const Skeleton = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => (
  <div aria-hidden className={cn("animate-pulse rounded-md bg-secondary motion-reduce:animate-none", className)} {...p} />
);

export const Kbd = ({ className, ...p }: React.HTMLAttributes<HTMLElement>) => (
  <kbd className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-border bg-secondary px-1 font-mono text-[11px] font-medium text-muted-foreground", className)} {...p} />
);

const statusDot = { online: "bg-success", degraded: "bg-warning", offline: "bg-destructive", pending: "bg-info", unknown: "bg-muted-foreground" } as const;
export type Status = keyof typeof statusDot;
export function StatusIndicator({ status = "online", label, className }: { status?: Status; label?: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm", className)}>
      <span aria-hidden className={cn("size-2 rounded-full", statusDot[status])} />{label ?? status}
    </span>
  );
}

export function EmptyState({ icon, title, description, action, className }: {
  icon?: React.ReactNode; title: string; description?: string; action?: React.ReactNode; className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-2 rounded-lg border border-dashed border-border px-6 py-10 text-center", className)}>
      {icon && <div className="text-muted-foreground [&_svg]:size-6">{icon}</div>}
      <h3 className="text-sm font-semibold">{title}</h3>
      {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}

/* Tooltip: one-line wrapper that bundles the provider. */
export function Tooltip({ content, children, side = "top", delayDuration = 200 }: {
  content: React.ReactNode; children: React.ReactElement; side?: "top" | "right" | "bottom" | "left"; delayDuration?: number;
}) {
  return (
    <T.Provider delayDuration={delayDuration}>
      <T.Root>
        <T.Trigger asChild>{children}</T.Trigger>
        <T.Portal>
          <T.Content side={side} sideOffset={6} className={cn(popSurface, "px-2 py-1 text-xs")}>{content}</T.Content>
        </T.Portal>
      </T.Root>
    </T.Provider>
  );
}

export const HoverCard = H.Root;
export const HoverCardTrigger = H.Trigger;
export const HoverCardContent = React.forwardRef<El<typeof H.Content>, Props<typeof H.Content>>(({ className, sideOffset = 6, ...p }, ref) => (
  <H.Portal><H.Content ref={ref} sideOffset={sideOffset} className={cn(popSurface, "w-72 p-3", className)} {...p} /></H.Portal>
));
HoverCardContent.displayName = "HoverCardContent";
