import * as React from "react";
import { File as FileIcon, UploadCloud, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import { useControllable } from "../../hooks/use-controllable";

export interface FileUploadProps {
  value?: File[]; defaultValue?: File[]; onValueChange?: (files: File[]) => void;
  accept?: string; multiple?: boolean; maxSizeMB?: number; disabled?: boolean; className?: string; id?: string;
}
const size = (b: number) => (b < 1024 ** 2 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 ** 2).toFixed(1)} MB`);

export function FileUpload({ value, defaultValue = [], onValueChange, accept, multiple = true, maxSizeMB = 10, disabled, className, id }: FileUploadProps) {
  const [files, setFiles] = useControllable<File[]>({ value, defaultValue, onChange: onValueChange });
  const [drag, setDrag] = React.useState(false);
  const [error, setError] = React.useState<string>();
  const inputRef = React.useRef<HTMLInputElement>(null);

  const add = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const tooBig = incoming.filter((f) => f.size > maxSizeMB * 1024 ** 2);
    setError(tooBig.length ? `${tooBig.map((f) => f.name).join(", ")} exceeds ${maxSizeMB} MB.` : undefined);
    const ok = incoming.filter((f) => f.size <= maxSizeMB * 1024 ** 2);
    setFiles((cur) => (multiple ? [...cur, ...ok] : ok.slice(0, 1)));
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <button type="button" disabled={disabled} onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); if (!disabled) add(e.dataTransfer.files); }}
        className={cn("flex flex-col items-center gap-1 rounded-lg border border-dashed border-input bg-card px-4 py-6 text-sm hover:bg-accent disabled:opacity-50", drag && "border-primary bg-accent", focusRing)}>
        <UploadCloud className="size-5 text-muted-foreground" aria-hidden />
        <span className="font-medium">Drop files or click to browse</span>
        <span className="text-xs text-muted-foreground">{accept ?? "Any file type"} · up to {maxSizeMB} MB</span>
      </button>
      <input ref={inputRef} id={id} type="file" className="sr-only" tabIndex={-1} accept={accept} multiple={multiple} disabled={disabled}
        onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
      {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
      {files.length > 0 && (
        <ul className="grid gap-1">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5 text-sm">
              <FileIcon className="size-4 text-muted-foreground" aria-hidden />
              <span className="min-w-0 flex-1 truncate">{f.name}</span>
              <span className="text-xs text-muted-foreground">{size(f.size)}</span>
              <button type="button" aria-label={`Remove ${f.name}`} className="rounded-sm text-muted-foreground hover:text-foreground" onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))}><X className="size-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
