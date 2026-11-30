import * as React from "react";
import { Command as C } from "cmdk";
import { Search } from "lucide-react";
import { cn } from "../../lib/utils";
import type { El, Props } from "../../lib/types";
import { Dialog, DialogContent, DialogTitle } from "../feedback/dialog";

export const Command = React.forwardRef<El<typeof C>, Props<typeof C>>(({ className, ...p }, ref) => (
  <C ref={ref} className={cn("flex w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className)} {...p} />
));
Command.displayName = "Command";

export const CommandInput = React.forwardRef<El<typeof C.Input>, Props<typeof C.Input>>(({ className, ...p }, ref) => (
  <div className="flex items-center gap-2 border-b border-border px-3">
    <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
    <C.Input ref={ref} className={cn("h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground", className)} {...p} />
  </div>
));
CommandInput.displayName = "CommandInput";

export const CommandList = ({ className, ...p }: Props<typeof C.List>) => (
  <C.List className={cn("max-h-72 overflow-y-auto overflow-x-hidden p-1", className)} {...p} />
);
export const CommandEmpty = (p: Props<typeof C.Empty>) => (
  <C.Empty className="py-6 text-center text-sm text-muted-foreground" {...p} />
);
export const CommandGroup = ({ className, ...p }: Props<typeof C.Group>) => (
  <C.Group className={cn("[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className)} {...p} />
);
export const CommandItem = ({ className, ...p }: Props<typeof C.Item>) => (
  <C.Item className={cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[selected=true]:bg-accent data-[disabled=true]:opacity-50 [&_svg]:size-4", className)} {...p} />
);
export const CommandSeparator = ({ className, ...p }: Props<typeof C.Separator>) => (
  <C.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...p} />
);

export function CommandDialog({ children, title = "Command menu", ...p }: React.ComponentProps<typeof Dialog> & { title?: string }) {
  return (
    <Dialog {...p}>
      <DialogContent className="top-[20%] translate-y-0 gap-0 overflow-hidden p-0">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <Command>{children}</Command>
      </DialogContent>
    </Dialog>
  );
}
