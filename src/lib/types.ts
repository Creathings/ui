import type { ComponentPropsWithoutRef, ElementType, ForwardRefExoticComponent, RefAttributes } from "react";

/** Ref element type of a forwardRef component (works for Radix and cmdk primitives). */
export type El<T> = T extends ForwardRefExoticComponent<infer P> ? (P extends RefAttributes<infer R> ? R : never) : never;
export type Props<T extends ElementType> = ComponentPropsWithoutRef<T>;
export interface Option { value: string; label: string; disabled?: boolean }
