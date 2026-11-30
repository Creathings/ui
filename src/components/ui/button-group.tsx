import * as React from "react";
import { Button, type ButtonProps } from "./button";
import { cn } from "../../lib/utils";

export function ButtonGroup({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div role="group" className={cn(
      "inline-flex [&>*:focus-visible]:z-10 [&>*:not(:first-child)]:-ml-px [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none",
      className)} {...p} />
  );
}

const iconSizes = { xs: "size-6", sm: "size-7", md: "size-8", lg: "size-10" } as const;
export interface IconButtonProps extends Omit<ButtonProps, "size" | "children" | "asChild"> {
  icon: React.ReactNode; label: string; size?: keyof typeof iconSizes;
}
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, label, size = "md", className, ...p }, ref) => (
    <Button ref={ref} size="icon" aria-label={label} title={label} className={cn(iconSizes[size], className)} {...p}>{icon}</Button>
  ),
);
IconButton.displayName = "IconButton";
