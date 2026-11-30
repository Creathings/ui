import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const headingVariants = cva("font-semibold tracking-tight text-foreground", {
  variants: {
    level: {
      display: "text-4xl font-bold leading-[1.1]", h1: "text-3xl leading-tight", h2: "text-2xl leading-tight",
      h3: "text-xl leading-snug", h4: "text-lg leading-snug", h5: "text-base leading-snug", h6: "text-sm leading-snug",
    },
  },
  defaultVariants: { level: "h2" },
});
export type HeadingLevel = NonNullable<VariantProps<typeof headingVariants>["level"]>;

export interface HeadingProps extends Omit<React.HTMLAttributes<HTMLHeadingElement>, "children">, VariantProps<typeof headingVariants> {
  children?: React.ReactNode;
}
export function Heading({ level = "h2", className, ...p }: HeadingProps) {
  const Tag = level === "display" ? "h1" : (level ?? "h2");
  return <Tag className={cn(headingVariants({ level }), className)} {...p} />;
}

const textVariants = cva("", {
  variants: {
    variant: {
      body: "text-sm leading-6", small: "text-[13px] leading-5", caption: "text-xs leading-4",
      label: "text-sm font-medium leading-none", code: "rounded-sm bg-secondary px-1 py-0.5 font-mono text-[0.85em]",
    },
    muted: { true: "text-muted-foreground", false: "" },
  },
  defaultVariants: { variant: "body", muted: false },
});
export interface TextProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
  as?: "p" | "span" | "label" | "code" | "div";
}
export function Text({ as, variant = "body", muted, className, ...p }: TextProps) {
  const Tag = as ?? (variant === "code" ? "code" : variant === "label" ? "label" : "p");
  return <Tag className={cn(textVariants({ variant, muted }), className)} {...p} />;
}
