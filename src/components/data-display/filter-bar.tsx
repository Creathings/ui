import * as React from "react";
import { X } from "lucide-react";
import type { Option } from "../../lib/types";
import { cn } from "../../lib/utils";
import { useControllable } from "../../hooks/use-controllable";
import { Button } from "../ui/button";
import { SearchInput } from "../forms/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../forms/select";

export interface FilterDef { id: string; label: string; options: Option[] }
export interface FilterState { query: string; filters: Record<string, string> }
export interface FilterBarProps {
  filters: FilterDef[]; value?: FilterState; defaultValue?: FilterState; onValueChange?: (v: FilterState) => void; className?: string;
}

export function FilterBar({ filters, value, defaultValue = { query: "", filters: {} }, onValueChange, className }: FilterBarProps) {
  const [v, setV] = useControllable({ value, defaultValue, onChange: onValueChange });
  const active = v.query !== "" || Object.values(v.filters).some((x) => x && x !== "all");
  return (
    <div role="search" className={cn("flex flex-wrap items-center gap-2", className)}>
      <SearchInput className="w-full" containerClassName="w-full sm:w-56" value={v.query} onValueChange={(query) => setV({ ...v, query })} />
      {filters.map((f) => (
        <Select key={f.id} value={v.filters[f.id] ?? "all"} onValueChange={(x) => setV({ ...v, filters: { ...v.filters, [f.id]: x } })}>
          <SelectTrigger aria-label={f.label} className="w-auto min-w-32"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{f.label}: all</SelectItem>
            {f.options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
          </SelectContent>
        </Select>
      ))}
      {active && <Button variant="ghost" size="sm" onClick={() => setV({ query: "", filters: {} })}><X />Clear</Button>}
    </div>
  );
}
