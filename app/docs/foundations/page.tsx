"use client";
import type { ReactNode } from "react";
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label, Switch,
  colorTokens, radiusScale, spacingScale, typeScale,
} from "@creathings/ui";
import { Bell, Check, ChevronRight, Copy, Database, Globe, Layers, Search, Settings, Trash2, User } from "lucide-react";

const principles = [
  ["Clean and functional", "Every element earns its place. No decoration without a job."],
  ["Borders over shadows", "Surfaces are separated by 1px borders and contrast, not heavy elevation."],
  ["Compact but comfortable", "32px controls and a 4px grid give density without clutter."],
  ["Neutral with one accent", "Warm grays carry the interface; deep navy marks the primary action."],
  ["Predictable states", "Hover, focus, disabled and loading look the same on every component."],
  ["Accessible by default", "Visible focus rings, labelled controls, text alongside color."],
];
const icons = { Search, Settings, Bell, User, Database, Globe, Layers, Copy, Check, Trash2, ChevronRight };

const H2 = ({ children }: { children: ReactNode }) => <h2 className="mb-3 mt-10 text-lg font-semibold tracking-tight">{children}</h2>;

function ThemePane({ mode }: { mode: "light" | "dark" }) {
  return (
    <div className={`${mode} grid gap-3 rounded-lg border border-border bg-background p-4 text-foreground`}>
      <div className="flex items-center justify-between"><span className="text-sm font-semibold capitalize">{mode}</span><Badge variant="success">Online</Badge></div>
      <div className="grid gap-1.5"><Label htmlFor={`tp-${mode}`}>Worker name</Label><Input id={`tp-${mode}`} defaultValue="edge-router" /></div>
      <div className="flex items-center gap-2"><Switch id={`ts-${mode}`} defaultChecked /><Label htmlFor={`ts-${mode}`}>Proxy traffic</Label></div>
      <Alert variant="warning"><AlertTitle>Usage at 82%</AlertTitle><AlertDescription>Upgrade before the quota resets.</AlertDescription></Alert>
      <div className="flex gap-2"><Button variant="primary" size="sm">Deploy</Button><Button variant="outline" size="sm">Cancel</Button><Button variant="ghost" size="sm">Docs</Button></div>
    </div>
  );
}

export default function FoundationsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-semibold tracking-tight">Design system</h1>
      <p className="mt-1 max-w-2xl text-muted-foreground">The tokens and principles behind every Creathings UI component. Everything on this page is rendered from the same CSS variables the components use.</p>

      <H2>Principles</H2>
      <div className="grid gap-3 sm:grid-cols-2">
        {principles.map(([t, d]) => (<Card key={t}><CardHeader className="border-b-0 pb-0"><CardTitle>{t}</CardTitle></CardHeader><CardContent className="pt-1 text-sm text-muted-foreground">{d}</CardContent></Card>))}
      </div>

      <H2>Color</H2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {colorTokens.map((t) => (
          <div key={t} className="overflow-hidden rounded-md border border-border">
            <div className="h-12 border-b border-border" style={{ background: `var(--${t})` }} />
            <div className="px-2 py-1.5"><div className="text-xs font-medium">{t}</div><div className="font-mono text-[11px] text-muted-foreground">--{t}</div></div>
          </div>
        ))}
      </div>

      <H2>Typography</H2>
      <div className="divide-y divide-border rounded-md border border-border bg-card">
        {typeScale.map((t) => (
          <div key={t.name} className="flex items-baseline justify-between gap-4 px-4 py-3">
            <span className={t.cls}>{t.name}: Ship it at the edge</span><span className="shrink-0 font-mono text-xs text-muted-foreground">{t.spec}</span>
          </div>
        ))}
      </div>

      <H2>Spacing</H2>
      <div className="grid gap-2 rounded-md border border-border bg-card p-4">
        {spacingScale.map((n) => (
          <div key={n} className="flex items-center gap-3 text-xs"><span className="w-16 font-mono text-muted-foreground">{n} · {n * 4}px</span><div className="h-3 rounded-sm bg-primary" style={{ width: n * 4 }} /></div>
        ))}
      </div>

      <H2>Radius</H2>
      <div className="flex flex-wrap gap-4">
        {radiusScale.map((r) => (<div key={r.name} className="grid justify-items-center gap-1.5"><div className={`size-16 border border-border bg-secondary ${r.cls}`} /><span className="text-xs">{r.name} <span className="font-mono text-muted-foreground">{r.value}</span></span></div>))}
      </div>

      <H2>Elevation</H2>
      <div className="grid gap-3 sm:grid-cols-3">
        {[["Base", "bg-background border border-border"], ["Raised (card)", "bg-card border border-border shadow-xs"], ["Overlay (popover)", "bg-popover border border-border shadow-sm"]].map(([n, c]) => (
          <div key={n} className={`rounded-lg p-4 text-sm ${c}`}>{n}<div className="mt-1 text-xs text-muted-foreground">Contrast and a 1px border first; shadow only on overlays.</div></div>
        ))}
      </div>

      <H2>Icons</H2>
      <p className="mb-3 text-sm text-muted-foreground">Lucide, 16px inside controls, 1.5–2px stroke, inheriting text color.</p>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
        {Object.entries(icons).map(([n, I]) => (<div key={n} className="grid justify-items-center gap-1 rounded-md border border-border bg-card py-3"><I className="size-4" aria-hidden /><span className="text-[11px] text-muted-foreground">{n}</span></div>))}
      </div>

      <H2>Theme preview</H2>
      <div className="grid gap-4 md:grid-cols-2"><ThemePane mode="light" /><ThemePane mode="dark" /></div>
      <Card className="mt-6"><CardHeader><CardTitle>Using the tokens</CardTitle><CardDescription>Override any variable to retheme the whole kit.</CardDescription></CardHeader>
        <CardContent><pre className="overflow-x-auto font-mono text-xs">{`:root { --primary: #0a6cff; --primary-foreground: #fff; }`}</pre></CardContent></Card>
    </div>
  );
}
