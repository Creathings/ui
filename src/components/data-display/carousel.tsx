import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";
import { IconButton } from "../ui/button-group";

/** Scroll-snap carousel: native scrolling and touch, plus previous/next buttons. */
export function Carousel({ children, className, label = "Carousel" }: { children: React.ReactNode; className?: string; label?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const by = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={cn("grid gap-2", className)}>
      <div ref={ref} tabIndex={0} className="flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-md [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {React.Children.map(children, (c, i) => (
          <div role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${React.Children.count(children)}`} className="min-w-0 shrink-0 basis-full snap-start sm:basis-1/2 lg:basis-1/3">{c}</div>
        ))}
      </div>
      <div className="flex justify-end gap-1">
        <IconButton variant="outline" size="sm" label="Previous slide" icon={<ChevronLeft />} onClick={() => by(-1)} />
        <IconButton variant="outline" size="sm" label="Next slide" icon={<ChevronRight />} onClick={() => by(1)} />
      </div>
    </div>
  );
}
