import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Alert, AlertDescription, AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger, Avatar, AvatarFallback, AvatarImage,
  Badge, Breadcrumb, Button, Calendar, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Carousel, Chart, CodeBlock,
  Collapsible, CollapsibleContent, CollapsibleTrigger, CopyButton, DataTable, Dialog, DialogClose, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger, EmptyState, FilterBar, HoverCard, HoverCardContent, HoverCardTrigger, Kbd,
  LoadingState, Pagination, Popover, PopoverContent, PopoverTrigger, Progress, Sheet, SheetContent, SheetDescription, SheetHeader,
  SheetTitle, SheetTrigger, Sidebar, SidebarItem, SidebarSection, Skeleton, Spinner, StatusIndicator, Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, toast, Tooltip, TreeView, AlertTitle, Input, Label,
  type BadgeProps, type Column, type AlertProps, type Status, type TreeNode,
} from "@creathings/ui";
import { Database, FileCode, FolderClosed, Globe, Inbox, Info, Layers, Settings } from "lucide-react";
import { bool, doc, s, select, text, type DocEntry, type Prop } from "./types";

interface Worker { id: string; name: string; region: string; requests: number; status: Status }
const workers: Worker[] = [
  { id: "1", name: "edge-router", region: "Western Europe", requests: 1284000, status: "online" },
  { id: "2", name: "image-resizer", region: "Asia-Pacific", requests: 402300, status: "degraded" },
  { id: "3", name: "auth-gateway", region: "North America", requests: 2210000, status: "online" },
  { id: "4", name: "cron-cleanup", region: "Western Europe", requests: 1200, status: "pending" },
  { id: "5", name: "legacy-api", region: "South America", requests: 90, status: "offline" },
  { id: "6", name: "kv-sync", region: "North America", requests: 76400, status: "online" },
  { id: "7", name: "webhook-relay", region: "Asia-Pacific", requests: 18200, status: "online" },
];
const columns: Column<Worker>[] = [
  { id: "name", header: "Worker", cell: (w) => <span className="font-medium">{w.name}</span>, sortValue: (w) => w.name },
  { id: "region", header: "Region", cell: (w) => w.region, sortValue: (w) => w.region },
  { id: "status", header: "Status", cell: (w) => <StatusIndicator status={w.status} /> },
  { id: "requests", header: "Requests", align: "right", cell: (w) => w.requests.toLocaleString("en-US"), sortValue: (w) => w.requests },
];
const tree: TreeNode[] = [
  { id: "src", label: "src", icon: <FolderClosed />, children: [
    { id: "index", label: "index.ts", icon: <FileCode /> },
    { id: "routes", label: "routes", icon: <FolderClosed />, children: [{ id: "api", label: "api.ts", icon: <FileCode /> }, { id: "auth", label: "auth.ts", icon: <FileCode /> }] },
  ] },
  { id: "wrangler", label: "wrangler.toml", icon: <FileCode /> },
];
const traffic = [{ label: "Mon", value: 42 }, { label: "Tue", value: 58 }, { label: "Wed", value: 51 }, { label: "Thu", value: 77 }, { label: "Fri", value: 69 }, { label: "Sat", value: 33 }, { label: "Sun", value: 28 }];
const links = [{ label: "Home", href: "#" }, { label: "Workers", href: "#" }, { label: "edge-router" }];

export const partB: DocEntry[] = [
  // ---------- Data display ----------
  doc({ slug: "avatar", title: "Avatar", category: "Data Display", description: "User image with an initials fallback.",
    controls: [select("size", ["sm", "md", "lg"], "md")],
    render: (v) => <Avatar size={s(v, "size") as Prop<typeof Avatar, "size">}><AvatarImage src="/missing.png" alt="" /><AvatarFallback>AK</AvatarFallback></Avatar> }),
  doc({ slug: "badge", title: "Badge", category: "Data Display", description: "Compact label for status or metadata.",
    controls: [select("variant", ["default", "secondary", "success", "warning", "destructive", "info", "outline"], "success"), text("label", "Active")],
    render: (v) => <Badge variant={s(v, "variant") as BadgeProps["variant"]}>{s(v, "label")}</Badge> }),
  doc({ slug: "card", title: "Card", category: "Data Display", description: "Bordered surface with header, content and footer.",
    render: () => (
      <Card className="w-72">
        <CardHeader><CardTitle>edge-router</CardTitle><CardDescription>Deployed 2 hours ago</CardDescription></CardHeader>
        <CardContent className="text-sm">1.28M requests in the last 24 hours.</CardContent>
        <CardFooter><Button size="sm" variant="primary">View logs</Button><Button size="sm" variant="ghost">Settings</Button></CardFooter>
      </Card>
    ) }),
  doc({ slug: "table", title: "Table", category: "Data Display", description: "Semantic table primitives inside a scrollable, bordered container.",
    render: () => (
      <Table className="w-[28rem]">
        <TableHeader><TableRow><TableHead>Worker</TableHead><TableHead>Region</TableHead></TableRow></TableHeader>
        <TableBody>{workers.slice(0, 3).map((w) => <TableRow key={w.id}><TableCell>{w.name}</TableCell><TableCell>{w.region}</TableCell></TableRow>)}</TableBody>
      </Table>
    ) }),
  doc({ slug: "data-table", title: "Data Table", category: "Data Display", description: "Sortable, paginated table. Click a header to sort; sort state is exposed with aria-sort.",
    controls: [bool("loading")],
    props: [["columns", "Column<T>[]", undefined, "id, header, cell, optional sortValue and align."], ["data", "T[]"], ["rowKey", "(row: T) => string"], ["pageSize", "number", "5"]],
    render: (v) => <div className="w-[34rem] max-w-full"><DataTable columns={columns} data={workers} rowKey={(w) => w.id} pageSize={4} loading={v.loading === true} caption="Workers" /></div> }),
  doc({ slug: "tooltip", title: "Tooltip", category: "Data Display", description: "Short hint on hover or keyboard focus.",
    controls: [select("side", ["top", "right", "bottom", "left"], "top")],
    render: (v) => <Tooltip content="Copy deploy URL" side={s(v, "side") as Prop<typeof Tooltip, "side">}><Button variant="outline">Hover or focus me</Button></Tooltip> }),
  doc({ slug: "hover-card", title: "Hover Card", category: "Data Display", description: "Rich preview shown on hover or focus.",
    render: () => (
      <HoverCard><HoverCardTrigger asChild><a href="#" className="text-sm font-medium underline underline-offset-4">@edge-router</a></HoverCardTrigger>
        <HoverCardContent><div className="text-sm font-medium">edge-router</div><p className="text-xs text-muted-foreground">Routes requests across 3 regions. 99.98% uptime.</p></HoverCardContent></HoverCard>
    ) }),
  doc({ slug: "progress", title: "Progress", category: "Data Display", description: "Completion of a task or quota.",
    controls: [select("tone", ["primary", "success", "warning", "destructive"], "primary"), select("value", ["10", "45", "80", "100"], "45")],
    render: (v) => <Progress className="w-64" aria-label="Quota used" value={Number(s(v, "value"))} tone={s(v, "tone") as Prop<typeof Progress, "tone">} /> }),
  doc({ slug: "skeleton", title: "Skeleton", category: "Data Display", description: "Placeholder shown while content loads.",
    render: () => <div className="flex items-center gap-3"><Skeleton className="size-10" /><div className="space-y-2"><Skeleton className="h-3 w-40" /><Skeleton className="h-3 w-28" /></div></div> }),
  doc({ slug: "empty-state", title: "Empty State", category: "Data Display", description: "Explains an empty area and offers the next action.",
    controls: [text("title", "No workers yet"), text("description", "Create a worker to start handling requests.")],
    render: (v) => <EmptyState className="w-80" icon={<Inbox />} title={s(v, "title")} description={s(v, "description")} action={<Button size="sm" variant="primary">Create worker</Button>} /> }),
  doc({ slug: "kbd", title: "Kbd", category: "Data Display", description: "Keyboard key or shortcut.",
    render: () => <div className="flex items-center gap-1 text-sm">Press <Kbd>⌘</Kbd><Kbd>K</Kbd> to search</div> }),
  doc({ slug: "status-indicator", title: "Status Indicator", category: "Data Display", description: "Dot plus text label, so status never relies on color alone.",
    controls: [select("status", ["online", "degraded", "offline", "pending", "unknown"], "online")],
    render: (v) => <StatusIndicator status={s(v, "status") as Status} /> }),
  doc({ slug: "filter-bar", title: "Filter Bar", category: "Data Display", description: "Search plus select filters with a clear action.",
    render: () => <FilterBar filters={[{ id: "region", label: "Region", options: [{ value: "weu", label: "Western Europe" }, { value: "apac", label: "Asia-Pacific" }] }, { id: "status", label: "Status", options: [{ value: "online", label: "Online" }, { value: "offline", label: "Offline" }] }]} /> }),

  // ---------- Navigation ----------
  doc({ slug: "tabs", title: "Tabs", category: "Navigation", description: "Switch between related panels. Arrow keys move between tabs.",
    render: () => (
      <Tabs defaultValue="metrics" className="w-80">
        <TabsList><TabsTrigger value="metrics">Metrics</TabsTrigger><TabsTrigger value="logs">Logs</TabsTrigger><TabsTrigger value="settings">Settings</TabsTrigger></TabsList>
        <TabsContent value="metrics" className="text-sm">Requests and errors for the last 24 hours.</TabsContent>
        <TabsContent value="logs" className="text-sm">Live tail of recent invocations.</TabsContent>
        <TabsContent value="settings" className="text-sm">Routes, variables and bindings.</TabsContent>
      </Tabs>
    ) }),
  doc({ slug: "breadcrumb", title: "Breadcrumb", category: "Navigation", description: "Shows where the current page sits in the hierarchy.",
    render: () => <Breadcrumb items={links} /> }),
  doc({ slug: "pagination", title: "Pagination", category: "Navigation", description: "Page navigation with ellipsis. Works controlled or uncontrolled.",
    controls: [select("siblingCount", ["0", "1", "2"], "1")],
    render: (v) => <Pagination pageCount={20} defaultPage={8} siblingCount={Number(s(v, "siblingCount"))} /> }),
  doc({ slug: "sidebar", title: "Sidebar", category: "Navigation", description: "Grouped navigation list. Use asChild to wrap your router's Link.",
    render: () => (
      <Sidebar className="w-56 rounded-md border border-border">
        <SidebarSection title="Compute"><SidebarItem href="#" active><Layers />Workers</SidebarItem><SidebarItem href="#"><Database />Storage</SidebarItem></SidebarSection>
        <SidebarSection title="Network"><SidebarItem href="#"><Globe />Domains</SidebarItem><SidebarItem href="#"><Settings />Settings</SidebarItem></SidebarSection>
      </Sidebar>
    ) }),

  // ---------- Feedback ----------
  doc({ slug: "alert", title: "Alert", category: "Feedback", description: "Inline message that stays on the page.",
    controls: [select("variant", ["default", "success", "warning", "destructive", "info"], "info"), text("title", "Deployment queued")],
    render: (v) => (
      <Alert className="w-96" variant={s(v, "variant") as AlertProps["variant"]}>
        <Info /><AlertTitle>{s(v, "title")}</AlertTitle><AlertDescription>Your worker will go live in about a minute.</AlertDescription>
      </Alert>
    ) }),
  doc({ slug: "alert-dialog", title: "Alert Dialog", category: "Feedback", description: "Interrupts to confirm a destructive or irreversible action.",
    render: () => (
      <AlertDialog>
        <AlertDialogTrigger asChild><Button variant="destructive">Delete worker</Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Delete edge-router?</AlertDialogTitle>
          <AlertDialogDescription>This removes the worker and its routes. This cannot be undone.</AlertDialogDescription>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction variant="destructive">Delete worker</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ) }),
  doc({ slug: "dialog", title: "Dialog", category: "Feedback", description: "Modal window for focused tasks. Traps focus and closes on Escape.",
    render: () => (
      <Dialog>
        <DialogTrigger asChild><Button variant="primary">Rename worker</Button></DialogTrigger>
        <DialogContent>
          <DialogHeader><DialogTitle>Rename worker</DialogTitle><DialogDescription>The URL changes immediately.</DialogDescription></DialogHeader>
          <div className="grid gap-1.5"><Label htmlFor="rn">Name</Label><Input id="rn" defaultValue="edge-router" /></div>
          <DialogFooter><DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose><DialogClose asChild><Button variant="primary">Save changes</Button></DialogClose></DialogFooter>
        </DialogContent>
      </Dialog>
    ) }),
  doc({ slug: "sheet", title: "Sheet / Drawer", category: "Feedback", description: "Panel that slides in from an edge.",
    controls: [select("side", ["right", "left", "top", "bottom"], "right")],
    render: (v) => (
      <Sheet>
        <SheetTrigger asChild><Button variant="outline">Open panel</Button></SheetTrigger>
        <SheetContent side={s(v, "side") as Prop<typeof SheetContent, "side">}>
          <SheetHeader><SheetTitle>Worker details</SheetTitle><SheetDescription>Bindings and environment.</SheetDescription></SheetHeader>
        </SheetContent>
      </Sheet>
    ) }),
  doc({ slug: "popover", title: "Popover", category: "Feedback", description: "Floating panel anchored to a trigger.",
    render: () => (
      <Popover><PopoverTrigger asChild><Button variant="outline">Environment</Button></PopoverTrigger>
        <PopoverContent><div className="grid gap-1.5"><Label htmlFor="pv">Variable</Label><Input id="pv" defaultValue="API_URL" /></div></PopoverContent></Popover>
    ) }),
  doc({ slug: "toast", title: "Toast", category: "Feedback", description: "Transient notification. Mount <Toaster /> once at the app root, then call toast().",
    controls: [select("type", ["message", "success", "error", "info"], "success")],
    render: (v) => <Button variant="outline" onClick={() => { const t = s(v, "type") as "message" | "success" | "error" | "info"; toast[t]("Worker deployed", { description: "edge-router is live." }); }}>Show toast</Button> }),
  doc({ slug: "loading-state", title: "Loading State", category: "Feedback", description: "Spinner with a label; Spinner is exported separately.",
    render: () => <div className="flex flex-col items-center gap-2"><LoadingState label="Deploying…" /><Spinner /></div> }),

  // ---------- Advanced ----------
  doc({ slug: "accordion", title: "Accordion", category: "Advanced", description: "Stacked sections that expand one at a time.",
    controls: [select("type", ["single", "multiple"], "single")],
    render: (v) => {
      const items = [["What is a worker?", "A function that runs at the edge."], ["How is it billed?", "Per request and CPU time."]] as const;
      const body = items.map(([q, a]) => <AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>);
      return v.type === "multiple" ? <Accordion type="multiple" className="w-80">{body}</Accordion> : <Accordion type="single" collapsible className="w-80">{body}</Accordion>;
    } }),
  doc({ slug: "collapsible", title: "Collapsible", category: "Advanced", description: "Show or hide a single region.",
    render: () => (
      <Collapsible className="w-64"><CollapsibleTrigger asChild><Button variant="outline" size="sm">Toggle details</Button></CollapsibleTrigger>
        <CollapsibleContent className="mt-2 rounded-md border border-border p-3 text-sm">Region: Western Europe. Runtime: V8 isolate.</CollapsibleContent></Collapsible>
    ) }),
  doc({ slug: "calendar", title: "Calendar", category: "Advanced", description: "Month grid built on react-day-picker. Supports single, multiple and range selection.",
    controls: [select("mode", ["single", "range"], "single")],
    render: (v) => <div className="rounded-md border border-border">{v.mode === "range" ? <Calendar mode="range" /> : <Calendar mode="single" />}</div> }),
  doc({ slug: "carousel", title: "Carousel", category: "Advanced", description: "Scroll-snap carousel with previous and next buttons.",
    render: () => <div className="w-96 max-w-full"><Carousel label="Featured workers">{["edge-router", "auth-gateway", "kv-sync", "webhook-relay"].map((n) => <Card key={n}><CardContent className="flex h-20 items-center justify-center text-sm font-medium">{n}</CardContent></Card>)}</Carousel></div> }),
  doc({ slug: "chart", title: "Chart", category: "Advanced", description: "Dependency-free SVG bar and line charts that follow the theme.",
    controls: [select("type", ["bar", "line"], "bar")],
    render: (v) => <div className="w-[28rem] max-w-full"><Chart title="Requests per day (thousands)" data={traffic} type={s(v, "type") as Prop<typeof Chart, "type">} unit="k" /></div> }),
  doc({ slug: "tree-view", title: "Tree View", category: "Advanced", description: "Hierarchical list. Arrow keys navigate, Enter selects, ←/→ collapse and expand.",
    render: () => <div className="w-64 rounded-md border border-border p-1"><TreeView label="Project files" nodes={tree} defaultExpanded={["src"]} defaultSelected="index" /></div> }),
  doc({ slug: "code-block", title: "Code Block", category: "Advanced", description: "Monospace snippet with a copy button.",
    controls: [select("language", ["ts", "bash", "json"], "ts")],
    render: (v) => <div className="w-96 max-w-full"><CodeBlock language={s(v, "language")} code={'export default {\n  fetch: () => new Response("Hello"),\n};'} /></div> }),
  doc({ slug: "copy-button", title: "Copy Button", category: "Advanced", description: "Copies a value and confirms with a check icon.",
    controls: [select("variant", ["ghost", "outline", "secondary"], "outline")],
    render: (v) => <CopyButton value="npm i @creathings/ui" variant={s(v, "variant") as Prop<typeof CopyButton, "variant">} /> }),
];
