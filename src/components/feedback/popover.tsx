import * as React from "react";
import * as P from "@radix-ui/react-popover";
import { cn } from "../../lib/utils";
import { popSurface } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const Popover = P.Root;
export const PopoverTrigger = P.Trigger;
export const PopoverAnchor = P.Anchor;
export const PopoverContent = React.forwardRef<El<typeof P.Content>, Props<typeof P.Content>>(
  ({ className, align = "start", sideOffset = 4, ...p }, ref) => (
    <P.Portal><P.Content ref={ref} align={align} sideOffset={sideOffset} className={cn(popSurface, "w-72 p-3", className)} {...p} /></P.Portal>
  ),
);
PopoverContent.displayName = "PopoverContent";
