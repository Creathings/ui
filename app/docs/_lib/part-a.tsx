import {
  Button, ButtonGroup, Checkbox, Combobox, Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
  ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger, Container, DatePicker,
  Divider, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
  DropdownMenuShortcut, DropdownMenuTrigger, AspectRatio, FileUpload, FormField, Grid, IconButton, Inline, Input, InputGroup, MultiSelect,
  RadioGroup, RadioGroupItem, Label, ScrollArea, SearchInput, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Separator,
  Slider, Stack, Switch, Textarea, toast,
  type ButtonProps, type Option,
} from "@creathings/ui";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Copy, Download, Mail, Plus, Settings, Trash2 } from "lucide-react";
import { bool, doc, s, select, text, type DocEntry, type Prop } from "./types";

const Box = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-md border border-border bg-secondary px-3 py-2 text-xs">{children}</div>
);
const regions: Option[] = [
  { value: "wnam", label: "Western North America" }, { value: "enam", label: "Eastern North America" },
  { value: "weu", label: "Western Europe" }, { value: "apac", label: "Asia-Pacific" }, { value: "sam", label: "South America" },
];
const buttonVariants = ["default", "primary", "secondary", "outline", "ghost", "destructive", "link"] as const;
const sizes = ["xs", "sm", "md", "lg"] as const;
const gaps = ["0", "1", "2", "3", "4", "6", "8"];

const RHF_CODE = `const schema = z.object({
  name: z.string().min(3, "Use at least 3 characters.").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and dashes only."),
  email: z.string().email("Enter a valid email address."),
});
type FormValues = z.infer<typeof schema>;

export function CreateWorkerForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  return (
    <form onSubmit={handleSubmit(save)} noValidate>
      <FormField label="Worker name" error={errors.name?.message} required>
        <Input {...register("name")} />
      </FormField>
      <FormField label="Owner email" error={errors.email?.message} required>
        <Input type="email" {...register("email")} />
      </FormField>
      <Button type="submit" variant="primary" loading={isSubmitting}>Create worker</Button>
    </form>
  );
}`;

export const partA: DocEntry[] = [
  // ---------- Layout ----------
  doc({ slug: "container", title: "Container", category: "Layout", description: "Centers content and constrains its max width.",
    controls: [select("size", ["sm", "md", "lg", "xl"], "md")],
    render: (v) => <Container size={s(v, "size") as Prop<typeof Container, "size">} className="rounded-md border border-dashed border-border py-3 text-center text-sm">Max-width container</Container> }),
  doc({ slug: "stack", title: "Stack", category: "Layout", description: "Vertical flex layout with a consistent gap.",
    controls: [select("gap", gaps, "3"), select("align", ["start", "center", "end", "stretch"], "stretch")],
    render: (v) => <Stack gap={Number(s(v, "gap")) as Prop<typeof Stack, "gap">} align={s(v, "align") as Prop<typeof Stack, "align">} className="w-56"><Box>One</Box><Box>Two</Box><Box>Three</Box></Stack> }),
  doc({ slug: "inline", title: "Inline", category: "Layout", description: "Horizontal flex layout that wraps, with gap, alignment and justification.",
    controls: [select("gap", gaps, "2"), select("justify", ["start", "center", "end", "between"], "start")],
    render: (v) => <Inline gap={Number(s(v, "gap")) as Prop<typeof Inline, "gap">} justify={s(v, "justify") as Prop<typeof Inline, "justify">} className="w-80"><Box>One</Box><Box>Two</Box><Box>Three</Box></Inline> }),
  doc({ slug: "grid", title: "Grid", category: "Layout", description: "Responsive column grid. Columns collapse on small screens.",
    controls: [select("cols", ["1", "2", "3", "4"], "3"), select("gap", gaps, "4")],
    render: (v) => <Grid cols={Number(s(v, "cols")) as Prop<typeof Grid, "cols">} gap={Number(s(v, "gap")) as Prop<typeof Grid, "gap">} className="w-96">{Array.from({ length: 6 }, (_, i) => <Box key={i}>{i + 1}</Box>)}</Grid> }),
  doc({ slug: "divider", title: "Separator & Divider", category: "Layout", description: "Separator draws a rule; Divider adds an optional centered label.",
    controls: [text("label", "or")],
    render: (v) => <div className="w-72 space-y-3"><Separator /><Divider>{s(v, "label")}</Divider></div> }),
  doc({ slug: "scroll-area", title: "Scroll Area", category: "Layout", description: "Scrollable region with a themed scrollbar.",
    render: () => <ScrollArea className="h-32 w-56 rounded-md border border-border"><div className="space-y-1 p-3 text-sm">{Array.from({ length: 12 }, (_, i) => <div key={i}>worker-{i + 1}.example.dev</div>)}</div></ScrollArea> }),
  doc({ slug: "aspect-ratio", title: "Aspect Ratio", category: "Layout", description: "Keeps a child at a fixed width-to-height ratio.",
    controls: [select("ratio", ["1", "1.333", "1.778", "2.333"], "1.778")],
    render: (v) => <div className="w-64"><AspectRatio ratio={Number(s(v, "ratio"))}><div className="flex size-full items-center justify-center rounded-md border border-border bg-secondary text-xs text-muted-foreground">{s(v, "ratio")}:1</div></AspectRatio></div> }),

  // ---------- Actions ----------
  doc({ slug: "button", title: "Button", category: "Actions", description: "Triggers an action. Seven variants, five sizes, disabled and loading states.",
    controls: [select("variant", buttonVariants, "primary"), select("size", [...sizes, "icon"], "md"), bool("disabled"), bool("loading")],
    props: [["asChild", "boolean", "false", "Render the child element instead of a <button>."]],
    render: (v) => (
      <Button variant={s(v, "variant") as ButtonProps["variant"]} size={s(v, "size") as ButtonProps["size"]} disabled={v.disabled === true} loading={v.loading === true}>
        {v.size === "icon" ? <Plus aria-label="Add" /> : "Deploy worker"}
      </Button>
    ),
    examples: [{ title: "With icon", render: () => <Button variant="outline"><Download />Export logs</Button> }] }),
  doc({ slug: "icon-button", title: "Icon Button", category: "Actions", description: "Icon-only button. The label is required and becomes the accessible name.",
    controls: [select("variant", buttonVariants, "outline"), select("size", sizes, "md"), bool("disabled")],
    props: [["label", "string", undefined, "Accessible name and tooltip text."], ["icon", "ReactNode", undefined, "Icon element."]],
    render: (v) => <IconButton label="Settings" icon={<Settings />} variant={s(v, "variant") as ButtonProps["variant"]} size={s(v, "size") as Prop<typeof IconButton, "size">} disabled={v.disabled === true} /> }),
  doc({ slug: "button-group", title: "Button Group", category: "Actions", description: "Joins related buttons into one segmented control.",
    controls: [select("variant", ["default", "outline", "secondary"], "outline")],
    render: (v) => <ButtonGroup aria-label="View"><Button variant={s(v, "variant") as ButtonProps["variant"]}>Day</Button><Button variant={s(v, "variant") as ButtonProps["variant"]}>Week</Button><Button variant={s(v, "variant") as ButtonProps["variant"]}>Month</Button></ButtonGroup> }),
  doc({ slug: "dropdown-menu", title: "Dropdown Menu", category: "Actions", description: "Menu of actions opened from a trigger. Full keyboard support.",
    render: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="outline">Worker actions</Button></DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>my-worker</DropdownMenuLabel>
          <DropdownMenuItem><Copy />Copy URL<DropdownMenuShortcut>⌘C</DropdownMenuShortcut></DropdownMenuItem>
          <DropdownMenuCheckboxItem checked>Logs enabled</DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem destructive><Trash2 />Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ) }),
  doc({ slug: "context-menu", title: "Context Menu", category: "Actions", description: "Menu opened by right click or long press.",
    render: () => (
      <ContextMenu>
        <ContextMenuTrigger className="flex h-24 w-64 items-center justify-center rounded-md border border-dashed border-border text-sm text-muted-foreground">Right-click here</ContextMenuTrigger>
        <ContextMenuContent><ContextMenuItem>Rename</ContextMenuItem><ContextMenuItem>Duplicate</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem destructive>Delete</ContextMenuItem></ContextMenuContent>
      </ContextMenu>
    ) }),
  doc({ slug: "command-menu", title: "Command Menu", category: "Actions", description: "Searchable list of commands. Press ⌘K anywhere in these docs for the dialog version.",
    render: () => (
      <Command className="w-72 rounded-md border border-border">
        <CommandInput placeholder="Type a command…" />
        <CommandList>
          <CommandEmpty>No commands found.</CommandEmpty>
          <CommandGroup heading="Workers"><CommandItem><Plus />Create worker</CommandItem><CommandItem><Mail />Invite teammate</CommandItem></CommandGroup>
          <CommandGroup heading="Account"><CommandItem><Settings />Settings</CommandItem></CommandGroup>
        </CommandList>
      </Command>
    ) }),

  // ---------- Forms ----------
  doc({ slug: "input", title: "Input", category: "Forms", description: "Single-line text field.",
    controls: [select("size", ["sm", "md", "lg"], "md"), bool("disabled"), bool("invalid"), text("placeholder", "my-worker")],
    render: (v) => <Input className="w-64" aria-label="Worker name" size={s(v, "size") as Prop<typeof Input, "size">} disabled={v.disabled === true} aria-invalid={v.invalid === true ? true : undefined} placeholder={s(v, "placeholder")} /> }),
  doc({ slug: "textarea", title: "Textarea", category: "Forms", description: "Multi-line text field.",
    controls: [bool("disabled"), bool("invalid")],
    render: (v) => <Textarea className="w-72" aria-label="Description" placeholder="Describe this worker…" disabled={v.disabled === true} aria-invalid={v.invalid === true ? true : undefined} /> }),
  doc({ slug: "select", title: "Select", category: "Forms", description: "Pick one option from a list.",
    controls: [bool("disabled")],
    render: (v) => (
      <div className="w-64"><Select disabled={v.disabled === true}>
        <SelectTrigger aria-label="Region"><SelectValue placeholder="Choose region" /></SelectTrigger>
        <SelectContent>{regions.map((r) => <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>)}</SelectContent>
      </Select></div>
    ) }),
  doc({ slug: "combobox", title: "Combobox", category: "Forms", description: "Select with type-ahead filtering.",
    controls: [bool("disabled")],
    render: (v) => <div className="w-64"><Combobox options={regions} placeholder="Choose region" disabled={v.disabled === true} /></div> }),
  doc({ slug: "checkbox", title: "Checkbox", category: "Forms", description: "Toggle one option on or off.",
    controls: [bool("disabled")],
    render: (v) => <div className="flex items-center gap-2"><Checkbox id="cb" disabled={v.disabled === true} defaultChecked /><Label htmlFor="cb">Enable analytics</Label></div> }),
  doc({ slug: "radio-group", title: "Radio Group", category: "Forms", description: "Choose exactly one option. Arrow keys move the selection.",
    controls: [bool("disabled")],
    render: (v) => (
      <RadioGroup defaultValue="auto" disabled={v.disabled === true} aria-label="Cache mode">
        {["auto", "standard", "bypass"].map((m) => <div key={m} className="flex items-center gap-2"><RadioGroupItem id={`rg-${m}`} value={m} /><Label htmlFor={`rg-${m}`}>{m}</Label></div>)}
      </RadioGroup>
    ) }),
  doc({ slug: "switch", title: "Switch", category: "Forms", description: "Immediately toggles a setting.",
    controls: [bool("disabled")],
    render: (v) => <div className="flex items-center gap-2"><Switch id="sw" disabled={v.disabled === true} defaultChecked /><Label htmlFor="sw">Proxy traffic</Label></div> }),
  doc({ slug: "slider", title: "Slider", category: "Forms", description: "Pick a value or range. Pass two values for a range.",
    controls: [bool("range"), bool("disabled")],
    render: (v) => <div className="w-64"><Slider aria-label="Timeout" key={String(v.range)} defaultValue={v.range === true ? [20, 70] : [40]} max={100} step={1} disabled={v.disabled === true} /></div> }),
  doc({ slug: "date-picker", title: "Date Picker", category: "Forms", description: "Calendar in a popover.",
    controls: [bool("disabled")],
    render: (v) => <div className="w-56"><DatePicker disabled={v.disabled === true} /></div> }),
  doc({ slug: "form-field", title: "Form Field", category: "Forms", description: "Connects a label, hint and error to its control. Works with React Hook Form and Zod (see the example).",
    controls: [text("error", ""), bool("required")],
    render: (v) => <div className="w-64"><FormField label="Worker name" description="Lowercase letters and dashes." error={s(v, "error") || undefined} required={v.required === true}><Input placeholder="my-worker" /></FormField></div>,
    examples: [{ title: "React Hook Form + Zod", render: () => <RhfZodExample />, code: RHF_CODE }] }),
  doc({ slug: "input-group", title: "Input Group", category: "Forms", description: "Input with leading or trailing adornments inside one border.",
    controls: [select("size", ["sm", "md", "lg"], "md")],
    render: (v) => <div className="w-72"><InputGroup size={s(v, "size") as Prop<typeof InputGroup, "size">} aria-label="Domain" leading={<Mail />} trailing=".workers.dev" placeholder="my-worker" /></div> }),
  doc({ slug: "search-input", title: "Search Input", category: "Forms", description: "Input with a search icon and a clear button.",
    controls: [select("size", ["sm", "md", "lg"], "md"), bool("disabled")],
    render: (v) => <div className="w-64"><SearchInput size={s(v, "size") as Prop<typeof SearchInput, "size">} placeholder="Search workers…" defaultValue="edge" disabled={v.disabled === true} /></div> }),
  doc({ slug: "multi-select", title: "Multi-select", category: "Forms", description: "Choose several options with search. Selected items show as badges.",
    controls: [bool("disabled")],
    render: (v) => <div className="w-72"><MultiSelect options={regions} placeholder="Choose regions" defaultValue={["weu", "apac", "sam"]} disabled={v.disabled === true} /></div> }),
  doc({ slug: "file-upload", title: "File Upload", category: "Forms", description: "Drag-and-drop or browse. Validates file size and lists selected files.",
    controls: [bool("multiple", true), bool("disabled")],
    render: (v) => <div className="w-80"><FileUpload multiple={v.multiple === true} disabled={v.disabled === true} maxSizeMB={5} accept=".js,.ts,.json" /></div> }),
];

/* ---- RHF + Zod demo (real form, real validation) ---- */

const schema = z.object({
  name: z.string().min(3, "Use at least 3 characters.").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and dashes only."),
  email: z.string().email("Enter a valid email address."),
});
type FormValues = z.infer<typeof schema>;

function RhfZodExample() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { name: "", email: "" } });
  const onSubmit = async (d: FormValues) => { await new Promise((r) => setTimeout(r, 600)); toast.success(`Created ${d.name}`); reset(); };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid w-72 gap-3">
      <FormField label="Worker name" error={errors.name?.message} required><Input {...register("name")} /></FormField>
      <FormField label="Owner email" error={errors.email?.message} required><Input type="email" {...register("email")} /></FormField>
      <Button type="submit" variant="primary" loading={isSubmitting}>Create worker</Button>
    </form>
  );
}
