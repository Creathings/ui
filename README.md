# @creathings/ui

Compact, token-driven React components (Radix + Tailwind v4 + CVA), inspired by Cloudflare Kumo and following shadcn/ui conventions. Neutral surfaces, borders over shadows, light and dark themes, a live docs playground in the same repo.

## Use it

```bash
npm i @creathings/ui react react-dom
```

```tsx
import "@creathings/ui/styles.css";            // once, at the app root (precompiled, no Tailwind needed)
import { Button, Badge, Toaster } from "@creathings/ui";

<Button variant="primary" size="sm">Deploy</Button>
```

Already on Tailwind v4? Import the tokens only and let your build generate the classes:

```css
@import "tailwindcss";
@import "@creathings/ui/tokens.css";
@source "../node_modules/@creathings/ui/dist";
```

Dark mode: add the `dark` class to `<html>` (or use the `useTheme` hook). Retheme by overriding the CSS variables (`--primary`, `--radius-md`, ...).

## What's included

- **Foundations:** tokens (color, type scale, spacing, radius, elevation), `Heading`, `Text`
- **Layout:** Container, Stack, Inline, Grid, Separator, Divider, ScrollArea, AspectRatio
- **Actions:** Button, IconButton, ButtonGroup, DropdownMenu, ContextMenu, Command (+ CommandDialog), CopyButton
- **Forms:** Input, Textarea, Select, Combobox, MultiSelect, Checkbox, RadioGroup, Switch, Slider, DatePicker, FormField, InputGroup, SearchInput, FileUpload
- **Data display:** Avatar, Badge, Card, Table, DataTable, Tooltip, HoverCard, Progress, Skeleton, EmptyState, Kbd, StatusIndicator, FilterBar
- **Navigation:** Tabs, Breadcrumb, Pagination, Sidebar
- **Feedback:** Alert, AlertDialog, Dialog, Sheet, Popover, Toaster / toast, Spinner, LoadingState
- **Advanced:** Accordion, Collapsible, Calendar, Carousel, Chart (SVG), TreeView, CodeBlock

Not built yet: Menubar, NavigationMenu. Forms use plain props, so React Hook Form + Zod work as in the FormField docs example (they are not dependencies of the package).

Every stateful component works controlled or uncontrolled (`value` / `defaultValue` / `onValueChange`).

## Develop

```bash
npm install
npm run docs        # docs + playground at http://localhost:3000
npm run dev         # rebuild the library on change
npm run typecheck
npm run build       # dist/: esm, cjs, d.ts, styles.css, tokens.css
```

Docs are generated from one registry (`app/docs/_lib/part-a.tsx`, `part-b.tsx`). Each entry is a single `render` function plus `controls`; the preview, the copyable TSX, the variants/sizes grid, the import line and the API table all come from it, so they cannot drift apart.

## Add a component

1. Create `src/components/<category>/<name>.tsx` (relative imports only; use `cn` and the shared styles in `src/lib`).
2. Export it from `src/index.ts`.
3. Add a `doc({...})` entry to the registry.

## Publish

```bash
npm login                  # account must own the @creathings scope
npm pack --dry-run         # inspect the tarball
npm version patch          # or minor / major
npm publish                # runs typecheck + build first; access is public
```

## Notes

- CodeBlock does not syntax-highlight; add Shiki in the docs app if you want colors.
- Accessibility: visible focus rings, labelled controls, keyboard support from Radix/cmdk, `aria-sort`, `aria-current`, reduced-motion respected. A full WCAG audit with assistive technology is still to do.
