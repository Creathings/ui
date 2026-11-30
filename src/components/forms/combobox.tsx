import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "../../lib/utils";
import type { Option } from "../../lib/types";
import { useControllable } from "../../hooks/use-controllable";
import { Button } from "../ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "../feedback/popover";
import { Badge } from "../data-display/badge";

interface BaseProps {
  options: Option[]; placeholder?: string; searchPlaceholder?: string; emptyText?: string;
  disabled?: boolean; className?: string; id?: string;
}

export interface ComboboxProps extends BaseProps { value?: string; defaultValue?: string; onValueChange?: (value: string) => void }
export function Combobox({ options, value, defaultValue = "", onValueChange, placeholder = "Select…", searchPlaceholder = "Search…", emptyText = "No results.", disabled, className, id }: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [v, setV] = useControllable({ value, defaultValue, onChange: onValueChange });
  const selected = options.find((o) => o.value === v);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button id={id} variant="outline" role="combobox" aria-expanded={open} disabled={disabled} className={cn("w-full justify-between font-normal", className)}>
          {selected ? selected.label : <span className="text-muted-foreground">{placeholder}</span>}
          <ChevronsUpDown className="opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem key={o.value} value={o.label} disabled={o.disabled} onSelect={() => { setV(o.value === v ? "" : o.value); setOpen(false); }}>
                  <Check className={o.value === v ? "opacity-100" : "opacity-0"} />{o.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export interface MultiSelectProps extends BaseProps { value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void; maxBadges?: number }
export function MultiSelect({ options, value, defaultValue = [], onValueChange, placeholder = "Select…", searchPlaceholder = "Search…", emptyText = "No results.", maxBadges = 2, disabled, className, id }: MultiSelectProps) {
  const [v, setV] = useControllable<string[]>({ value, defaultValue, onChange: onValueChange });
  const toggle = (val: string) => setV((cur) => (cur.includes(val) ? cur.filter((x) => x !== val) : [...cur, val]));
  const chosen = options.filter((o) => v.includes(o.value));
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button id={id} variant="outline" role="combobox" disabled={disabled} className={cn("h-auto min-h-8 w-full justify-between py-1 font-normal", className)}>
          <span className="flex flex-wrap gap-1">
            {chosen.length === 0 && <span className="text-muted-foreground">{placeholder}</span>}
            {chosen.slice(0, maxBadges).map((o) => <Badge key={o.value} variant="secondary">{o.label}</Badge>)}
            {chosen.length > maxBadges && <Badge variant="outline">+{chosen.length - maxBadges}</Badge>}
          </span>
          <ChevronsUpDown className="opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem key={o.value} value={o.label} disabled={o.disabled} aria-selected={v.includes(o.value)} onSelect={() => toggle(o.value)}>
                  <Check className={v.includes(o.value) ? "opacity-100" : "opacity-0"} />{o.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
