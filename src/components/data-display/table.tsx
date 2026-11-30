import * as React from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import { cn } from "../../lib/utils";
import { Pagination } from "../navigation/pagination";
import { Skeleton } from "./primitives";

export const Table = ({ className, ...p }: React.TableHTMLAttributes<HTMLTableElement>) => (
  <div className="relative w-full overflow-x-auto rounded-lg border border-border bg-card">
    <table className={cn("w-full caption-bottom text-sm", className)} {...p} />
  </div>
);
export const TableHeader = ({ className, ...p }: React.HTMLAttributes<HTMLTableSectionElement>) => <thead className={cn("border-b border-border bg-muted/50", className)} {...p} />;
export const TableBody = ({ className, ...p }: React.HTMLAttributes<HTMLTableSectionElement>) => <tbody className={cn("[&_tr:last-child]:border-0", className)} {...p} />;
export const TableRow = ({ className, ...p }: React.HTMLAttributes<HTMLTableRowElement>) => <tr className={cn("border-b border-border hover:bg-accent/40", className)} {...p} />;
export const TableHead = ({ className, ...p }: React.ThHTMLAttributes<HTMLTableCellElement>) => <th scope="col" className={cn("h-8 px-3 text-left text-xs font-medium text-muted-foreground", className)} {...p} />;
export const TableCell = ({ className, ...p }: React.TdHTMLAttributes<HTMLTableCellElement>) => <td className={cn("h-9 px-3 align-middle", className)} {...p} />;
export const TableCaption = ({ className, ...p }: React.HTMLAttributes<HTMLTableCaptionElement>) => <caption className={cn("border-t border-border p-2 text-xs text-muted-foreground", className)} {...p} />;

export interface Column<T> {
  id: string; header: React.ReactNode; cell: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number; align?: "left" | "right"; className?: string;
}
export interface DataTableProps<T> {
  columns: Column<T>[]; data: T[]; rowKey: (row: T) => string; pageSize?: number;
  loading?: boolean; empty?: React.ReactNode; caption?: string;
}

export function DataTable<T>({ columns, data, rowKey, pageSize = 5, loading, empty = "No results.", caption }: DataTableProps<T>) {
  const [sort, setSort] = React.useState<{ id: string; dir: "asc" | "desc" } | null>(null);
  const [page, setPage] = React.useState(1);

  const rows = React.useMemo(() => {
    const col = columns.find((c) => c.id === sort?.id);
    if (!sort || !col?.sortValue) return data;
    const get = col.sortValue;
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...data].sort((a, b) => {
      const x = get(a), y = get(b);
      return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))) * dir;
    });
  }, [data, columns, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const current = Math.min(page, pageCount);
  const visible = rows.slice((current - 1) * pageSize, current * pageSize);
  const toggle = (id: string) => setSort((s) => (s?.id !== id ? { id, dir: "asc" } : s.dir === "asc" ? { id, dir: "desc" } : null));

  return (
    <div className="grid gap-2">
      <Table aria-busy={loading || undefined}>
        {caption && <TableCaption className="sr-only">{caption}</TableCaption>}
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {columns.map((c) => {
              const active = sort?.id === c.id;
              return (
                <TableHead key={c.id} aria-sort={active ? (sort?.dir === "asc" ? "ascending" : "descending") : undefined} className={cn(c.align === "right" && "text-right", c.className)}>
                  {c.sortValue ? (
                    <button type="button" onClick={() => toggle(c.id)} className="inline-flex items-center gap-1 hover:text-foreground">
                      {c.header}{active ? (sort?.dir === "asc" ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />) : <ChevronsUpDown className="size-3 opacity-50" />}
                    </button>
                  ) : c.header}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? Array.from({ length: 3 }, (_, i) => (
            <TableRow key={i}>{columns.map((c) => <TableCell key={c.id}><Skeleton className="h-4 w-full" /></TableCell>)}</TableRow>
          )) : visible.length === 0 ? (
            <TableRow><TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">{empty}</TableCell></TableRow>
          ) : visible.map((row) => (
            <TableRow key={rowKey(row)}>
              {columns.map((c) => <TableCell key={c.id} className={cn(c.align === "right" && "text-right", c.className)}>{c.cell(row)}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {rows.length > pageSize && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{(current - 1) * pageSize + 1}–{Math.min(current * pageSize, rows.length)} of {rows.length}</span>
          <Pagination page={current} pageCount={pageCount} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
