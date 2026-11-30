import { Check, Copy } from "lucide-react";
import { IconButton, type IconButtonProps } from "./button-group";
import { useCopy } from "../../hooks/use-copy";

export interface CopyButtonProps extends Omit<IconButtonProps, "icon" | "label" | "onClick"> { value: string }
export function CopyButton({ value, variant = "ghost", ...p }: CopyButtonProps) {
  const { copied, copy } = useCopy();
  return <IconButton variant={variant} label={copied ? "Copied" : "Copy"} icon={copied ? <Check /> : <Copy />} onClick={() => copy(value)} {...p} />;
}
