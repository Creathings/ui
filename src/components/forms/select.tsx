import * as React from "react";
import * as S from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";
import { focusRing, menuItem, popSurface } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const Select = S.Root;
export const SelectGroup = S.Group;
export const SelectValue = S.Value;

export const SelectTrigger = React.forwardRef<El<typeof S.Trigger>, Props<typeof S.Trigger>>(({ className, children, ...p }, ref) => (
  <S.Trigger ref={ref} className={cn("flex h-8 w-full items-center justify-between gap-2 rounded-md border border-input bg-card px-2.5 text-sm",
    "data-[placeholder]:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive", focusRing, className)} {...p}>
    {children}<S.Icon asChild><ChevronDown className="size-4 opacity-60" /></S.Icon>
  </S.Trigger>
));
SelectTrigger.displayName = "SelectTrigger";

export const SelectContent = React.forwardRef<El<typeof S.Content>, Props<typeof S.Content>>(({ className, children, ...p }, ref) => (
  <S.Portal>
    <S.Content ref={ref} position="popper" sideOffset={4} className={cn(popSurface, "max-h-72 min-w-[var(--radix-select-trigger-width)]", className)} {...p}>
      <S.Viewport>{children}</S.Viewport>
    </S.Content>
  </S.Portal>
));
SelectContent.displayName = "SelectContent";

export const SelectItem = React.forwardRef<El<typeof S.Item>, Props<typeof S.Item>>(({ className, children, ...p }, ref) => (
  <S.Item ref={ref} className={cn(menuItem, "pl-8", className)} {...p}>
    <span className="absolute left-2 flex size-4 items-center justify-center"><S.ItemIndicator><Check /></S.ItemIndicator></span>
    <S.ItemText>{children}</S.ItemText>
  </S.Item>
));
SelectItem.displayName = "SelectItem";
