import { useCallback, useRef, useState } from "react";

/** Lets a component work both controlled (`value`) and uncontrolled (`defaultValue`). */
export function useControllable<T>({ value, defaultValue, onChange }: {
  value?: T; defaultValue: T; onChange?: (value: T) => void;
}) {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = (controlled ? value : inner) as T;
  const ref = useRef(current);
  ref.current = current;
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === "function" ? (next as (prev: T) => T)(ref.current) : next;
      if (!controlled) setInner(v);
      onChange?.(v);
    },
    [controlled, onChange],
  );
  return [current, set] as const;
}
