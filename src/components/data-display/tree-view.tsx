import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";
import { useControllable } from "../../hooks/use-controllable";

export interface TreeNode { id: string; label: React.ReactNode; icon?: React.ReactNode; children?: TreeNode[] }
export interface TreeViewProps {
  nodes: TreeNode[]; expanded?: string[]; defaultExpanded?: string[]; onExpandedChange?: (ids: string[]) => void;
  selected?: string; defaultSelected?: string; onSelectedChange?: (id: string) => void; className?: string; label?: string;
}
interface Flat { node: TreeNode; depth: number; parent?: string }

function flatten(nodes: TreeNode[], open: Set<string>, depth = 0, parent?: string, out: Flat[] = []): Flat[] {
  for (const node of nodes) {
    out.push({ node, depth, parent });
    if (node.children?.length && open.has(node.id)) flatten(node.children, open, depth + 1, node.id, out);
  }
  return out;
}

/** WAI-ARIA tree: arrows move/expand/collapse, Enter or Space selects. */
export function TreeView({ nodes, expanded, defaultExpanded = [], onExpandedChange, selected, defaultSelected = "", onSelectedChange, className, label = "Tree" }: TreeViewProps) {
  const [open, setOpen] = useControllable({ value: expanded, defaultValue: defaultExpanded, onChange: onExpandedChange });
  const [sel, setSel] = useControllable({ value: selected, defaultValue: defaultSelected, onChange: onSelectedChange });
  const [focusId, setFocusId] = React.useState(nodes[0]?.id ?? "");
  const ref = React.useRef<HTMLDivElement>(null);
  const items = flatten(nodes, new Set(open));

  const focus = (id: string) => {
    setFocusId(id);
    ref.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus();
  };
  const toggle = (id: string) => setOpen((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const it = items[i];
    if (!it) return;
    const hasKids = !!it.node.children?.length;
    const isOpen = open.includes(it.node.id);
    switch (e.key) {
      case "ArrowDown": e.preventDefault(); { const n = items[i + 1]; if (n) focus(n.node.id); } break;
      case "ArrowUp": e.preventDefault(); { const n = items[i - 1]; if (n) focus(n.node.id); } break;
      case "ArrowRight": e.preventDefault(); if (hasKids && !isOpen) toggle(it.node.id); else if (hasKids) { const n = items[i + 1]; if (n) focus(n.node.id); } break;
      case "ArrowLeft": e.preventDefault(); if (hasKids && isOpen) toggle(it.node.id); else if (it.parent) focus(it.parent); break;
      case "Home": e.preventDefault(); { const n = items[0]; if (n) focus(n.node.id); } break;
      case "End": e.preventDefault(); { const n = items[items.length - 1]; if (n) focus(n.node.id); } break;
      case "Enter": case " ": e.preventDefault(); setSel(it.node.id); if (hasKids) toggle(it.node.id); break;
    }
  };

  return (
    <div ref={ref} role="tree" aria-label={label} className={cn("grid text-sm", className)}>
      {items.map(({ node, depth }, i) => {
        const hasKids = !!node.children?.length;
        const isOpen = open.includes(node.id);
        return (
          <div key={node.id} role="treeitem" data-id={node.id} aria-level={depth + 1} aria-selected={sel === node.id}
            aria-expanded={hasKids ? isOpen : undefined} tabIndex={focusId === node.id ? 0 : -1}
            onKeyDown={(e) => onKeyDown(e, i)} onFocus={() => setFocusId(node.id)}
            onClick={() => { setSel(node.id); if (hasKids) toggle(node.id); }}
            style={{ paddingLeft: 8 + depth * 16 }}
            className={cn("flex h-7 cursor-default items-center gap-1.5 rounded-md pr-2 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4",
              sel === node.id && "bg-accent font-medium")}>
            <ChevronRight aria-hidden className={cn("shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none", isOpen && "rotate-90", !hasKids && "invisible")} />
            {node.icon}<span className="truncate">{node.label}</span>
          </div>
        );
      })}
    </div>
  );
}
