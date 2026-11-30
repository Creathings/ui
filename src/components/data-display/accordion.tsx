import * as React from "react";
import * as A from "@radix-ui/react-accordion";
import * as C from "@radix-ui/react-collapsible";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const Accordion = A.Root;
export const AccordionItem = React.forwardRef<El<typeof A.Item>, Props<typeof A.Item>>(({ className, ...p }, ref) => (
  <A.Item ref={ref} className={cn("border-b border-border", className)} {...p} />
));
AccordionItem.displayName = "AccordionItem";
export const AccordionTrigger = React.forwardRef<El<typeof A.Trigger>, Props<typeof A.Trigger>>(({ className, children, ...p }, ref) => (
  <A.Header className="flex">
    <A.Trigger ref={ref} className={cn("flex flex-1 items-center justify-between py-3 text-left text-sm font-medium hover:underline [&[data-state=open]>svg]:rotate-180", focusRing, className)} {...p}>
      {children}<ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none" aria-hidden />
    </A.Trigger>
  </A.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";
export const AccordionContent = React.forwardRef<El<typeof A.Content>, Props<typeof A.Content>>(({ className, children, ...p }, ref) => (
  <A.Content ref={ref} className="overflow-hidden text-sm text-muted-foreground" {...p}><div className={cn("pb-3", className)}>{children}</div></A.Content>
));
AccordionContent.displayName = "AccordionContent";

export const Collapsible = C.Root;
export const CollapsibleTrigger = C.Trigger;
export const CollapsibleContent = C.Content;
