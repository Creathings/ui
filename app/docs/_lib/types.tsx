import type { ComponentProps, ElementType, ReactNode } from "react";

export const CATEGORIES = ["Layout", "Actions", "Forms", "Data Display", "Navigation", "Feedback", "Advanced"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Values = Record<string, string | boolean>;
export type Control =
  | { name: string; kind: "select"; options: readonly string[]; default: string }
  | { name: string; kind: "boolean"; default: boolean }
  | { name: string; kind: "text"; default: string };

export interface Example { title: string; render: () => ReactNode; code?: string }
export interface DocEntry {
  slug: string; title: string; category: Category; description: string;
  controls?: Control[];
  /** Rows of [prop, type, default, description] shown in the API table, in addition to the controls. */
  props?: [string, string, string?, string?][];
  render: (v: Values) => ReactNode;
  examples?: Example[];
}

export const select = (name: string, options: readonly string[], def: string): Control => ({ name, kind: "select", options, default: def });
export const bool = (name: string, def = false): Control => ({ name, kind: "boolean", default: def });
export const text = (name: string, def: string): Control => ({ name, kind: "text", default: def });

export type Prop<C extends ElementType, K extends keyof ComponentProps<C>> = ComponentProps<C>[K];
export const s = (v: Values, k: string) => String(v[k]);
export const b = (v: Values, k: string) => Boolean(v[k]);
export const doc = (e: DocEntry) => e;
