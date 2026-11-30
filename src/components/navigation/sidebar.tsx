import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";

export const Sidebar = ({ className, ...p }: React.HTMLAttributes<HTMLElement>) => (
  <nav aria-label="Sidebar" className={cn("flex w-full flex-col gap-4 p-3 text-sm", className)} {...p} />
);
export function SidebarSection({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  const id = React.useId();
  return (
    <div role="group" aria-labelledby={id} className={cn("grid gap-0.5", className)}>
      <div id={id} className="px-2 pb-1 text-xs font-medium text-muted-foreground">{title}</div>
      {children}
    </div>
  );
}
export interface SidebarItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> { active?: boolean; asChild?: boolean }
export const SidebarItem = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(({ active, asChild, className, ...p }, ref) => {
  const Comp = asChild ? Slot : "a";
  return <Comp ref={ref} aria-current={active ? "page" : undefined}
    className={cn("flex h-7 items-center gap-2 rounded-md px-2 text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-4", active && "bg-accent font-medium text-foreground", focusRing, className)} {...p} />;
});
SidebarItem.displayName = "SidebarItem";
