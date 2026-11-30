import { CATEGORIES, type DocEntry } from "./types";
import { partA } from "./part-a";
import { partB } from "./part-b";

export const registry: DocEntry[] = [...partA, ...partB];
export const groups = CATEGORIES.map((category) => ({ category, items: registry.filter((e) => e.category === category) }));
export const bySlug = (slug: string) => registry.find((e) => e.slug === slug);
