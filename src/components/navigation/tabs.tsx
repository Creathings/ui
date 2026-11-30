import * as React from "react";
import * as T from "@radix-ui/react-tabs";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const Tabs = T.Root;
export const TabsList = React.forwardRef<El<typeof T.List>, Props<typeof T.List>>(({ className, ...p }, ref) => (
  <T.List ref={ref} className={cn("inline-flex h-9 w-full items-end gap-4 border-b border-border", className)} {...p} />
));
TabsList.displayName = "TabsList";
export const TabsTrigger = React.forwardRef<El<typeof T.Trigger>, Props<typeof T.Trigger>>(({ className, ...p }, ref) => (
  <T.Trigger ref={ref} className={cn("-mb-px inline-flex h-9 items-center border-b-2 border-transparent px-0.5 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-50 data-[state=active]:border-primary data-[state=active]:text-foreground", focusRing, className)} {...p} />
));
TabsTrigger.displayName = "TabsTrigger";
export const TabsContent = React.forwardRef<El<typeof T.Content>, Props<typeof T.Content>>(({ className, ...p }, ref) => (
  <T.Content ref={ref} className={cn("mt-3 rounded-md", focusRing, className)} {...p} />
));
TabsContent.displayName = "TabsContent";
