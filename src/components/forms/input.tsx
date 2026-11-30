import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const inputVariants = cva(
  "w-full rounded-md border border-input bg-card px-2.5 text-sm placeholder:text-muted-foreground transition-colors " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 " +
    "aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive",
  { variants: { size: { sm: "h-7", md: "h-8", lg: "h-10 text-base" } }, defaultVariants: { size: "md" } },
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, size, ...props }, ref) => (
  <input ref={ref} className={cn(inputVariants({ size }), className)} {...props} />
));
Input.displayName = "Input";
