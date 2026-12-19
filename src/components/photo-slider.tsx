"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Photo = { src: string; alt: string };

// Swipeable photo gallery: swipe on phones, arrows on devices with a mouse, dots below.
// No auto play, all photos have the same format (3:4), so the box never jumps.
export function PhotoSlider({ photos, prevLabel, nextLabel, dotLabel }: { photos: Photo[]; prevLabel: string; nextLabel: string; dotLabel: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(photos.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={track}
        className="flex overflow-x-auto snap-x snap-mandatory rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-roledescription="carousel"
      >
        {photos.map((p, i) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={1200}
            height={1600}
            loading={i === 0 ? "eager" : "lazy"}
            className="w-full flex-none snap-center aspect-[3/4] object-cover"
          />
        ))}
      </div>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={prevLabel}
            className={`pointer-coarse:hidden absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/70 text-white flex items-center justify-center hover:bg-primary transition-colors ${index === 0 ? "invisible" : ""}`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={nextLabel}
            className={`pointer-coarse:hidden absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/70 text-white flex items-center justify-center hover:bg-primary transition-colors ${index === photos.length - 1 ? "invisible" : ""}`}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <div className="flex justify-center gap-2 mt-4">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`${dotLabel} ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-primary" : "w-2.5 bg-gray-500 hover:bg-gray-300"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
