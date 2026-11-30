"use client";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Moon, Sun } from "lucide-react";
import {
  Badge, Button, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, IconButton, Kbd,
  Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger, Sidebar, SidebarItem, SidebarSection, Toaster, useTheme,
} from "@creathings/ui";
import { groups } from "../_lib/registry";

function Nav({ pathname }: { pathname: string }) {
  return (
    <Sidebar>
      <SidebarSection title="Foundations">
        <SidebarItem asChild active={pathname === "/docs/foundations"}><Link href="/docs/foundations">Design system</Link></SidebarItem>
      </SidebarSection>
      {groups.map((g) => (
        <SidebarSection key={g.category} title={g.category}>
          {g.items.map((e) => (
            <SidebarItem asChild key={e.slug} active={pathname === `/docs/components/${e.slug}`}>
              <Link href={`/docs/components/${e.slug}`}>{e.title}</Link>
            </SidebarItem>
          ))}
        </SidebarSection>
      ))}
    </Sidebar>
  );
}

export function DocsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggle } = useTheme();
  const [cmd, setCmd] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => setNavOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCmd((o) => !o); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => { setCmd(false); router.push(href); };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 flex h-12 items-center gap-2 border-b border-border bg-background px-3">
        <Sheet open={navOpen} onOpenChange={setNavOpen}>
          <SheetTrigger asChild><IconButton className="md:hidden" variant="ghost" label="Open navigation" icon={<Menu />} /></SheetTrigger>
          <SheetContent side="left" className="w-64 overflow-y-auto p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <SheetDescription className="sr-only">Browse the documentation</SheetDescription>
            <Nav pathname={pathname} />
          </SheetContent>
        </Sheet>
        <Link href="/docs/foundations" className="text-sm font-semibold">Creathings UI</Link>
        <Badge variant="outline">v0.1</Badge>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setCmd(true)}>Search<Kbd>⌘K</Kbd></Button>
          <IconButton variant="outline" label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} icon={theme === "dark" ? <Sun /> : <Moon />} onClick={toggle} />
        </div>
      </header>
      <div className="mx-auto flex max-w-7xl">
        <aside className="sticky top-12 hidden h-[calc(100vh-3rem)] w-60 shrink-0 overflow-y-auto border-r border-border md:block"><Nav pathname={pathname} /></aside>
        <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
      </div>
      <CommandDialog open={cmd} onOpenChange={setCmd} title="Search documentation">
        <CommandInput placeholder="Jump to a component…" />
        <CommandList>
          <CommandEmpty>No matches.</CommandEmpty>
          <CommandGroup heading="Foundations"><CommandItem value="design system foundations" onSelect={() => go("/docs/foundations")}>Design system</CommandItem></CommandGroup>
          {groups.map((g) => (
            <CommandGroup key={g.category} heading={g.category}>
              {g.items.map((e) => <CommandItem key={e.slug} value={`${e.title} ${g.category}`} onSelect={() => go(`/docs/components/${e.slug}`)}>{e.title}</CommandItem>)}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
      <Toaster theme={theme} />
    </div>
  );
}
