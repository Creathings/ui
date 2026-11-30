import * as React from "react";
import * as M from "@radix-ui/react-context-menu";
import { cn } from "../../lib/utils";
import { menuItem, popSurface } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const ContextMenu = M.Root;
export const ContextMenuTrigger = M.Trigger;

export const ContextMenuContent = React.forwardRef<El<typeof M.Content>, Props<typeof M.Content>>(
  ({ className, ...p }, ref) => (
    <M.Portal><M.Content ref={ref} className={cn(popSurface, "min-w-44", className)} {...p} /></M.Portal>
  ),
);
ContextMenuContent.displayName = "ContextMenuContent";

export const ContextMenuItem = React.forwardRef<El<typeof M.Item>, Props<typeof M.Item> & { destructive?: boolean }>(
  ({ className, destructive, ...p }, ref) => (
    <M.Item ref={ref} className={cn(menuItem, destructive && "text-destructive", className)} {...p} />
  ),
);
ContextMenuItem.displayName = "ContextMenuItem";

export const ContextMenuLabel = ({ className, ...p }: Props<typeof M.Label>) => (
  <M.Label className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)} {...p} />
);
export const ContextMenuSeparator = ({ className, ...p }: Props<typeof M.Separator>) => (
  <M.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...p} />
);
