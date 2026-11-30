import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useControllable } from "../../hooks/use-controllable";
import { Button } from "../ui/button";

function pages(page: number, count: number, sib: number): (number | "gap")[] {
  const set = new Set<number>([1, count, page]);
  for (let i = page - sib; i <= page + sib; i++) if (i > 1 && i < count) set.add(i);
  const sorted = [...set].filter((n) => n >= 1 && n <= count).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  let prev = 0;
  for (const n of sorted) { if (prev && n - prev > 1) out.push("gap"); out.push(n); prev = n; }
  return out;
}

export interface PaginationProps { page?: number; defaultPage?: number; pageCount: number; onPageChange?: (page: number) => void; siblingCount?: number }
export function Pagination({ page, defaultPage = 1, pageCount, onPageChange, siblingCount = 1 }: PaginationProps) {
  const [p, setP] = useControllable({ value: page, defaultValue: defaultPage, onChange: onPageChange });
  return (
    <nav aria-label="Pagination">
      <ul className="flex items-center gap-1">
        <li><Button variant="ghost" size="icon" aria-label="Previous page" disabled={p <= 1} onClick={() => setP(p - 1)}><ChevronLeft /></Button></li>
        {pages(p, pageCount, siblingCount).map((n, i) => (
          <li key={n === "gap" ? `gap-${i}` : n}>
            {n === "gap" ? <span aria-hidden className="px-1 text-muted-foreground">…</span>
              : <Button variant={n === p ? "primary" : "ghost"} size="icon" aria-label={`Page ${n}`} aria-current={n === p ? "page" : undefined} onClick={() => setP(n)}>{n}</Button>}
          </li>
        ))}
        <li><Button variant="ghost" size="icon" aria-label="Next page" disabled={p >= pageCount} onClick={() => setP(p + 1)}><ChevronRight /></Button></li>
      </ul>
    </nav>
  );
}
