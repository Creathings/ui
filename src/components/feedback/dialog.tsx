import * as React from "react";
import * as D from "@radix-ui/react-dialog";
import * as AD from "@radix-ui/react-alert-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import { buttonVariants } from "../ui/button";
import type { El, Props } from "../../lib/types";

const overlay = "fixed inset-0 z-50 bg-black/50";
const surface = "fixed z-50 border border-border bg-card text-card-foreground";
const closeBtn = cn("absolute right-3 top-3 rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground", focusRing);

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export const DialogTitle = React.forwardRef<El<typeof D.Title>, Props<typeof D.Title>>(({ className, ...p }, ref) => (
  <D.Title ref={ref} className={cn("text-base font-semibold leading-tight", className)} {...p} />
));
DialogTitle.displayName = "DialogTitle";
export const DialogDescription = React.forwardRef<El<typeof D.Description>, Props<typeof D.Description>>(({ className, ...p }, ref) => (
  <D.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...p} />
));
DialogDescription.displayName = "DialogDescription";
export const DialogHeader = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("flex flex-col gap-1", className)} {...p} />;
export const DialogFooter = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("flex justify-end gap-2 pt-2", className)} {...p} />;

export const DialogContent = React.forwardRef<El<typeof D.Content>, Props<typeof D.Content>>(({ className, children, ...p }, ref) => (
  <D.Portal>
    <D.Overlay className={overlay} />
    <D.Content ref={ref} className={cn(surface, "left-1/2 top-1/2 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-3 rounded-lg p-4", className)} {...p}>
      {children}
      <D.Close className={closeBtn} aria-label="Close"><X className="size-4" /></D.Close>
    </D.Content>
  </D.Portal>
));
DialogContent.displayName = "DialogContent";

/* Alert dialog: requires an explicit choice, no outside-click dismissal. */
export const AlertDialog = AD.Root;
export const AlertDialogTrigger = AD.Trigger;
export const AlertDialogContent = React.forwardRef<El<typeof AD.Content>, Props<typeof AD.Content>>(({ className, ...p }, ref) => (
  <AD.Portal>
    <AD.Overlay className={overlay} />
    <AD.Content ref={ref} className={cn(surface, "left-1/2 top-1/2 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-3 rounded-lg p-4", className)} {...p} />
  </AD.Portal>
));
AlertDialogContent.displayName = "AlertDialogContent";
export const AlertDialogTitle = ({ className, ...p }: Props<typeof AD.Title>) => <AD.Title className={cn("text-base font-semibold", className)} {...p} />;
export const AlertDialogDescription = ({ className, ...p }: Props<typeof AD.Description>) => <AD.Description className={cn("text-sm text-muted-foreground", className)} {...p} />;
export const AlertDialogFooter = DialogFooter;
export const AlertDialogCancel = ({ className, ...p }: Props<typeof AD.Cancel>) => <AD.Cancel className={cn(buttonVariants({ variant: "outline" }), className)} {...p} />;
export const AlertDialogAction = ({ className, variant = "primary", ...p }: Props<typeof AD.Action> & VariantProps<typeof buttonVariants>) => (
  <AD.Action className={cn(buttonVariants({ variant }), className)} {...p} />
);

/* Sheet (side drawer). */
const sheetVariants = cva(cn(surface, "flex flex-col gap-3 p-4"), {
  variants: {
    side: {
      right: "inset-y-0 right-0 h-full w-80 max-w-[90vw] border-l", left: "inset-y-0 left-0 h-full w-80 max-w-[90vw] border-l-0 border-r",
      top: "inset-x-0 top-0 border-b", bottom: "inset-x-0 bottom-0 border-t",
    },
  },
  defaultVariants: { side: "right" },
});
export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;
export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;
export const SheetHeader = DialogHeader;
export const SheetFooter = DialogFooter;
export const SheetContent = React.forwardRef<El<typeof D.Content>, Props<typeof D.Content> & VariantProps<typeof sheetVariants>>(
  ({ side, className, children, ...p }, ref) => (
    <D.Portal>
      <D.Overlay className={overlay} />
      <D.Content ref={ref} className={cn(sheetVariants({ side }), className)} {...p}>
        {children}
        <D.Close className={closeBtn} aria-label="Close"><X className="size-4" /></D.Close>
      </D.Content>
    </D.Portal>
  ),
);
SheetContent.displayName = "SheetContent";
