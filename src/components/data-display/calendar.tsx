import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, type DayPickerProps } from "react-day-picker";
import { cn } from "../../lib/utils";
import { buttonVariants } from "../ui/button";

export type CalendarProps = DayPickerProps;
export function Calendar({ className, classNames, showOutsideDays = true, ...p }: CalendarProps) {
  const nav = cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-7");
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "relative flex flex-col gap-4", month: "grid gap-2",
        month_caption: "flex h-7 items-center justify-center text-sm font-medium",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous: nav, button_next: nav, month_grid: "border-collapse",
        weekdays: "flex", weekday: "w-8 text-xs font-normal text-muted-foreground", week: "mt-1 flex",
        day: "size-8 p-0 text-center text-sm", day_button: "size-8 rounded-md hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        selected: "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button:hover]:bg-primary",
        today: "[&>button]:border [&>button]:border-primary", outside: "opacity-40", disabled: "opacity-30", hidden: "invisible",
        ...classNames,
      }}
      components={{ Chevron: ({ orientation }) => (orientation === "left" ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />) }}
      {...p}
    />
  );
}
