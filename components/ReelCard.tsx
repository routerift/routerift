"use client";

import { useEffect, useRef, useState } from "react";

// Instagram embed is laid out at this width. We scale the whole thing down
// to fit the card, so it stays sharp and proportional on every screen.
const NATIVE_W = 444;
// Visible part: profile header + video. Everything below (likes, comments,
// "View more on Instagram") is clipped away. Tweak this if a little too much
// or too little of the bottom shows.
const VISIBLE_H = 600;
// Iframe is taller than the visible area so it never shows its own scrollbar.
const IFRAME_H = 780;

export default function ReelCard({ id }: { id: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / NATIVE_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative w-full overflow-hidden rounded-2xl border border-line bg-black shadow-glow"
      style={{ height: VISIBLE_H * scale }}
    >
      <iframe
        src={`https://www.instagram.com/reel/${id}/embed`}
        title={`RouteRift reel ${id}`}
        loading="lazy"
        scrolling="no"
        allowFullScreen
        style={{
          width: NATIVE_W,
          height: IFRAME_H,
          border: 0,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      />
    </div>
  );
}
