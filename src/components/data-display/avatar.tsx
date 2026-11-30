import * as React from "react";
import * as A from "@radix-ui/react-avatar";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import type { El, Props } from "../../lib/types";

const avatarVariants = cva("relative inline-flex shrink-0 overflow-hidden rounded-md border border-border bg-secondary", {
  variants: { size: { sm: "size-6 text-[10px]", md: "size-8 text-xs", lg: "size-10 text-sm" } },
  defaultVariants: { size: "md" },
});
export const Avatar = React.forwardRef<El<typeof A.Root>, Props<typeof A.Root> & VariantProps<typeof avatarVariants>>(({ className, size, ...p }, ref) => (
  <A.Root ref={ref} className={cn(avatarVariants({ size }), className)} {...p} />
));
Avatar.displayName = "Avatar";
export const AvatarImage = React.forwardRef<El<typeof A.Image>, Props<typeof A.Image>>(({ className, ...p }, ref) => (
  <A.Image ref={ref} className={cn("size-full object-cover", className)} {...p} />
));
AvatarImage.displayName = "AvatarImage";
export const AvatarFallback = React.forwardRef<El<typeof A.Fallback>, Props<typeof A.Fallback>>(({ className, ...p }, ref) => (
  <A.Fallback ref={ref} className={cn("flex size-full items-center justify-center font-medium text-muted-foreground", className)} {...p} />
));
AvatarFallback.displayName = "AvatarFallback";
