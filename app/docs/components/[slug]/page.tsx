"use client";
import { Children, isValidElement, useMemo, useState, type ReactNode } from "react";
import { notFound, useParams } from "next/navigation";
import reactElementToJSXString from "react-element-to-jsx-string";
import * as UI from "@creathings/ui";
import { Badge, Breadcrumb, Button, CodeBlock, Input, Label, Switch } from "@creathings/ui";
import { bySlug } from "../../_lib/registry";
import type { Control, DocEntry, Values } from "../../_lib/types";

const toJsx = (node: ReactNode) => {
  try {
    return reactElementToJSXString(node, { showFunctions: true, functionValue: () => "handler", useBooleanShorthandSyntax: true, maxInlineAttributesLineLength: 90 });
  } catch { return "// Code preview unavailable for this example."; }
};

function collectImports(node: ReactNode, out: Set<string>) {
  Children.forEach(node, (c) => {
    if (!isValidElement(c)) return;
    if (typeof c.type !== "string") {
      const t = c.type as { displayName?: string; name?: string };
      const n = t.displayName ?? t.name;
      if (n && n in UI) out.add(n);
    }
    collectImports((c.props as { children?: ReactNode }).children, out);
  });
}

function ControlRow({ c, value, onChange }: { c: Control; value: string | boolean; onChange: (v: string | boolean) => void }) {
  const id = `ctl-${c.name}`;
  return (
    <div className="grid gap-1.5 sm:grid-cols-[6rem_1fr] sm:items-center">
      <Label htmlFor={c.kind === "select" ? undefined : id} className="text-xs text-muted-foreground">{c.name}</Label>
      {c.kind === "select" && (
        <div role="radiogroup" aria-label={c.name} className="flex flex-wrap gap-1">
          {c.options.map((o) => (
            <Button key={o} role="radio" aria-checked={o === value} size="xs" variant={o === value ? "primary" : "outline"} onClick={() => onChange(o)}>{o}</Button>
          ))}
        </div>
      )}
      {c.kind === "boolean" && <Switch id={id} checked={value === true} onCheckedChange={onChange} />}
      {c.kind === "text" && <Input id={id} size="sm" value={String(value)} onChange={(e) => onChange(e.target.value)} />}
    </div>
  );
}

const Preview = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-32 flex-wrap items-center justify-center gap-3 overflow-x-auto rounded-md border border-border bg-background p-6">{children}</div>
);
const H2 = ({ children }: { children: ReactNode }) => <h2 className="mb-3 mt-10 text-lg font-semibold tracking-tight">{children}</h2>;

function Playground({ entry }: { entry: DocEntry }) {
  const controls = entry.controls ?? [];
  const [values, setValues] = useState<Values>(() => Object.fromEntries(controls.map((c) => [c.name, c.default])));
  const element = entry.render(values);
  const code = useMemo(() => toJsx(element), [element]);
  const imports = useMemo(() => { const set = new Set<string>(); collectImports(element, set); return [...set].sort(); }, [element]);
  const variantControls = controls.filter((c): c is Extract<Control, { kind: "select" }> => c.kind === "select" && (c.name === "variant" || c.name === "size"));

  const rows: [string, string, string, string][] = [
    ...controls.map((c): [string, string, string, string] => [c.name, c.kind === "select" ? c.options.join(" | ") : c.kind === "boolean" ? "boolean" : "string", String(c.default || "—"), ""]),
    ...(entry.props ?? []).map((r): [string, string, string, string] => [r[0], r[1], r[2] ?? "—", r[3] ?? ""]),
  ];

  return (
    <>
      <H2>Playground</H2>
      <Preview>{element}</Preview>
      {controls.length > 0 && <div className="mt-3 grid gap-2 rounded-md border border-border bg-card p-3">{controls.map((c) => (
        <ControlRow key={c.name} c={c} value={values[c.name] ?? c.default} onChange={(v) => setValues((s) => ({ ...s, [c.name]: v }))} />
      ))}</div>}
      <CodeBlock className="mt-3" language="tsx" code={code} />

      <H2>Installation</H2>
      <CodeBlock language="bash" code="npm i @creathings/ui" />
      <CodeBlock className="mt-2" language="tsx" code={`import "@creathings/ui/styles.css"; // once, at your app root\nimport { ${imports.join(", ") || entry.title.replace(/\W/g, "")} } from "@creathings/ui";`} />

      {variantControls.map((c) => (
        <section key={c.name}>
          <H2>{c.name === "variant" ? "Variants" : "Sizes"}</H2>
          <div className="flex flex-wrap items-end gap-4 rounded-md border border-border bg-background p-6">
            {c.options.map((o) => (
              <div key={o} className="flex flex-col items-center gap-2">{entry.render({ ...values, [c.name]: o })}<span className="text-xs text-muted-foreground">{o}</span></div>
            ))}
          </div>
        </section>
      ))}

      {(entry.examples ?? []).map((ex) => (
        <section key={ex.title}>
          <H2>{ex.title}</H2>
          <Preview>{ex.render()}</Preview>
          <CodeBlock className="mt-3" language="tsx" code={ex.code ?? toJsx(ex.render())} />
        </section>
      ))}

      <H2>API reference</H2>
      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground"><tr><th className="px-3 py-2 font-medium">Prop</th><th className="px-3 py-2 font-medium">Type</th><th className="px-3 py-2 font-medium">Default</th><th className="px-3 py-2 font-medium">Description</th></tr></thead>
          <tbody>{rows.length === 0 ? <tr><td className="px-3 py-3 text-muted-foreground" colSpan={4}>Accepts the standard props of the underlying element or Radix primitive.</td></tr> : rows.map(([n, t, d, desc]) => (
            <tr key={n} className="border-b border-border last:border-0"><td className="px-3 py-2 font-mono text-xs">{n}</td><td className="px-3 py-2 font-mono text-xs text-muted-foreground">{t}</td><td className="px-3 py-2 font-mono text-xs">{d}</td><td className="px-3 py-2 text-muted-foreground">{desc}</td></tr>
          ))}</tbody>
        </table>
      </div>
    </>
  );
}

export default function ComponentPage() {
  const { slug } = useParams<{ slug: string }>();
  const entry = bySlug(slug);
  if (!entry) notFound();
  return (
    <article className="mx-auto max-w-3xl">
      <Breadcrumb items={[{ label: "Docs", href: "/docs/foundations" }, { label: entry.category }, { label: entry.title }]} />
      <div className="mt-3 flex items-center gap-2"><h1 className="text-3xl font-semibold tracking-tight">{entry.title}</h1><Badge variant="secondary">{entry.category}</Badge></div>
      <p className="mt-1 text-muted-foreground">{entry.description}</p>
      <Playground key={entry.slug} entry={entry} />
    </article>
  );
}
