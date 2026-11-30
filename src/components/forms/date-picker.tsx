import * as React from "react";
import { CalendarIcon } from "lucide-react";
import { cn } from "../../lib/utils";
import { useControllable } from "../../hooks/use-controllable";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../feedback/popover";
import { Calendar } from "../data-display/calendar";

export interface DatePickerProps {
  value?: Date; defaultValue?: Date; onValueChange?: (date: Date | undefined) => void;
  placeholder?: string; disabled?: boolean; className?: string; id?: string;
}
const fmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

export function DatePicker({ value, defaultValue, onValueChange, placeholder = "Pick a date", disabled, className, id }: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = useControllable<Date | undefined>({ value, defaultValue, onChange: onValueChange });
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button id={id} variant="outline" disabled={disabled} className={cn("w-full justify-start font-normal", !date && "text-muted-foreground", className)}>
          <CalendarIcon />{date ? fmt.format(date) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar mode="single" selected={date} onSelect={(d) => { setDate(d); setOpen(false); }} />
      </PopoverContent>
    </Popover>
  );
}
