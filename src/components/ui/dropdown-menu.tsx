import * as React from "react";
import * as M from "@radix-ui/react-dropdown-menu";
import { Check } from "lucide-react";
import { cn } from "../../lib/utils";
import { menuItem, popSurface } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const DropdownMenu = M.Root;
export const DropdownMenuTrigger = M.Trigger;
export const DropdownMenuGroup = M.Group;
export const DropdownMenuRadioGroup = M.RadioGroup;

export const DropdownMenuContent = React.forwardRef<El<typeof M.Content>, Props<typeof M.Content>>(
  ({ className, sideOffset = 4, ...p }, ref) => (
    <M.Portal><M.Content ref={ref} sideOffset={sideOffset} className={cn(popSurface, "min-w-44", className)} {...p} /></M.Portal>
  ),
);
DropdownMenuContent.displayName = "DropdownMenuContent";

export const DropdownMenuItem = React.forwardRef<El<typeof M.Item>, Props<typeof M.Item> & { destructive?: boolean }>(
  ({ className, destructive, ...p }, ref) => (
    <M.Item ref={ref} className={cn(menuItem, destructive && "text-destructive", className)} {...p} />
  ),
);
DropdownMenuItem.displayName = "DropdownMenuItem";

export const DropdownMenuCheckboxItem = React.forwardRef<El<typeof M.CheckboxItem>, Props<typeof M.CheckboxItem>>(
  ({ className, children, ...p }, ref) => (
    <M.CheckboxItem ref={ref} className={cn(menuItem, "pl-8", className)} {...p}>
      <span className="absolute left-2 flex size-4 items-center justify-center"><M.ItemIndicator><Check /></M.ItemIndicator></span>
      {children}
    </M.CheckboxItem>
  ),
);
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

export const DropdownMenuRadioItem = React.forwardRef<El<typeof M.RadioItem>, Props<typeof M.RadioItem>>(
  ({ className, children, ...p }, ref) => (
    <M.RadioItem ref={ref} className={cn(menuItem, "pl-8", className)} {...p}>
      <span className="absolute left-2 flex size-4 items-center justify-center"><M.ItemIndicator><Check /></M.ItemIndicator></span>
      {children}
    </M.RadioItem>
  ),
);
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

export const DropdownMenuLabel = ({ className, ...p }: Props<typeof M.Label>) => (
  <M.Label className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)} {...p} />
);
export const DropdownMenuSeparator = ({ className, ...p }: Props<typeof M.Separator>) => (
  <M.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...p} />
);
export const DropdownMenuShortcut = ({ className, ...p }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span className={cn("ml-auto font-mono text-xs text-muted-foreground", className)} {...p} />
);
