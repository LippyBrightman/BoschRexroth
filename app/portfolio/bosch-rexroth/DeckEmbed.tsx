"use client";

import { useEffect, useRef, useState } from "react";

const SLIDE_W = 1920;
const SLIDE_H = 1080;

export default function DeckEmbed({ src }: { src: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const recompute = () => {
      const w = el.clientWidth;
      setScale(Math.min(1, w / SLIDE_W));
    };

    recompute();
    const ro = new ResizeObserver(recompute);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="mt-10 w-full overflow-hidden rounded-3xl border border-line bg-ink shadow-xl"
      style={{ height: SLIDE_H * scale }}
    >
      <iframe
        src={src}
        title="Bosch Rexroth Interview deck"
        loading="lazy"
        allow="fullscreen"
        style={{
          width: SLIDE_W,
          height: SLIDE_H,
          border: 0,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          display: "block",
        }}
      />
    </div>
  );
}
