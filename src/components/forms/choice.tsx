import * as React from "react";
import * as L from "@radix-ui/react-label";
import * as C from "@radix-ui/react-checkbox";
import * as R from "@radix-ui/react-radio-group";
import * as S from "@radix-ui/react-switch";
import { Check } from "lucide-react";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import type { El, Props } from "../../lib/types";

export const Label = React.forwardRef<El<typeof L.Root>, Props<typeof L.Root>>(({ className, ...p }, ref) => (
  <L.Root ref={ref} className={cn("text-sm font-medium leading-none peer-disabled:opacity-50", className)} {...p} />
));
Label.displayName = "Label";

export const Checkbox = React.forwardRef<El<typeof C.Root>, Props<typeof C.Root>>(({ className, ...p }, ref) => (
  <C.Root ref={ref} className={cn("peer flex size-4 shrink-0 items-center justify-center rounded-sm border border-input bg-card disabled:opacity-50",
    "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", focusRing, className)} {...p}>
    <C.Indicator><Check className="size-3" strokeWidth={3} /></C.Indicator>
  </C.Root>
));
Checkbox.displayName = "Checkbox";

export const RadioGroup = React.forwardRef<El<typeof R.Root>, Props<typeof R.Root>>(({ className, ...p }, ref) => (
  <R.Root ref={ref} className={cn("grid gap-2", className)} {...p} />
));
RadioGroup.displayName = "RadioGroup";
export const RadioGroupItem = React.forwardRef<El<typeof R.Item>, Props<typeof R.Item>>(({ className, ...p }, ref) => (
  <R.Item ref={ref} className={cn("peer flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-card disabled:opacity-50 data-[state=checked]:border-primary", focusRing, className)} {...p}>
    <R.Indicator><span className="block size-2 rounded-full bg-primary" /></R.Indicator>
  </R.Item>
));
RadioGroupItem.displayName = "RadioGroupItem";

export const Switch = React.forwardRef<El<typeof S.Root>, Props<typeof S.Root>>(({ className, ...p }, ref) => (
  <S.Root ref={ref} className={cn("peer inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent bg-input disabled:opacity-50 data-[state=checked]:bg-primary", focusRing, className)} {...p}>
    <S.Thumb className="block size-4 translate-x-0.5 rounded-full bg-white transition-transform motion-reduce:transition-none data-[state=checked]:translate-x-[18px]" />
  </S.Root>
));
Switch.displayName = "Switch";
