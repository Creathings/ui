import * as React from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { Label } from "./choice";
import type { InputProps } from "./input";
import { useControllable } from "../../hooks/use-controllable";

export interface FormFieldProps {
  label: React.ReactNode; description?: React.ReactNode; error?: React.ReactNode; required?: boolean;
  className?: string; children: React.ReactElement<Record<string, unknown>>;
}
/** Wires a label, hint and error message to a single child control (id, aria-invalid, aria-describedby). */
export function FormField({ label, description, error, required, className, children }: FormFieldProps) {
  const id = React.useId();
  const describedBy = [description ? `${id}-desc` : null, error ? `${id}-err` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("grid gap-1.5", className)}>
      <Label htmlFor={id}>{label}{required && <span aria-hidden className="ml-0.5 text-destructive">*</span>}</Label>
      {React.cloneElement(children, { id, required, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {description && <p id={`${id}-desc`} className="text-xs text-muted-foreground">{description}</p>}
      {error && <p id={`${id}-err`} role="alert" className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export interface InputGroupProps extends InputProps {
  leading?: React.ReactNode; trailing?: React.ReactNode; containerClassName?: string;
}
export const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(
  ({ leading, trailing, size, className, containerClassName, disabled, ...p }, ref) => (
    <div className={cn("flex items-center gap-2 rounded-md border border-input bg-card px-2.5 text-sm focus-within:ring-2 focus-within:ring-ring has-[[aria-invalid=true]]:border-destructive",
      size === "lg" ? "h-10" : size === "sm" ? "h-7" : "h-8", disabled && "opacity-50", containerClassName)}>
      {leading && <span className="flex text-muted-foreground [&_svg]:size-4">{leading}</span>}
      <input ref={ref} disabled={disabled} className={cn("min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground", className)} {...p} />
      {trailing && <span className="flex text-muted-foreground [&_svg]:size-4">{trailing}</span>}
    </div>
  ),
);
InputGroup.displayName = "InputGroup";

export interface SearchInputProps extends Omit<InputGroupProps, "value" | "defaultValue" | "onChange" | "leading" | "trailing" | "type"> {
  value?: string; defaultValue?: string; onValueChange?: (value: string) => void;
}
export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(({ value, defaultValue = "", onValueChange, ...p }, ref) => {
  const [v, setV] = useControllable({ value, defaultValue, onChange: onValueChange });
  return (
    <InputGroup ref={ref} inputMode="search" aria-label="Search" placeholder="Search…" {...p} value={v} onChange={(e) => setV(e.target.value)}
      leading={<SearchIcon />}
      trailing={v ? <button type="button" aria-label="Clear search" className="rounded-sm hover:text-foreground" onClick={() => setV("")}><X /></button> : null} />
  );
});
SearchInput.displayName = "SearchInput";
