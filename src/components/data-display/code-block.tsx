import { cn } from "../../lib/utils";
import { CopyButton } from "../ui/copy-button";

export function CodeBlock({ code, language, className }: { code: string; language?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-md border border-border bg-secondary", className)}>
      <div className="flex h-8 items-center justify-between border-b border-border pl-3 pr-1 text-xs text-muted-foreground">
        <span className="font-mono">{language ?? "code"}</span>
        <CopyButton value={code} size="sm" aria-label="Copy code" />
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-[13px] leading-5"><code>{code}</code></pre>
    </div>
  );
}
