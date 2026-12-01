"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A silent looping clip for the case study scroll, standing in for a GIF.
 * Nothing downloads until the clip is close to the screen. It plays while
 * it is in view and pauses when it leaves. The small button lets visitors
 * stop it, and visitors who ask for reduced motion get a still with a play button.
 */
export function StreamVideo({
  src,
  poster,
  alt,
  width,
  height,
}: {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Set when the visitor pauses by hand, so scrolling does not restart it.
  const held = useRef(false);

  useEffect(() => {
    const w = wrap.current;
    if (!w) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) held.current = true;

    // Start fetching a screen and a half before the clip arrives.
    const loader = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          loader.disconnect();
        }
      },
      { rootMargin: "150% 0px" },
    );
    loader.observe(w);

    const player = new IntersectionObserver(
      ([e]) => {
        const v = video.current;
        if (!v) return;
        if (e.isIntersecting && !held.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    player.observe(w);

    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  function toggle() {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      held.current = false;
      v.play().catch(() => {});
    } else {
      held.current = true;
      v.pause();
    }
  }

  return (
    <div ref={wrap} className="group relative" style={{ aspectRatio: `${width} / ${height}` }}>
      <video
        ref={video}
        src={near ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        width={width}
        height={height}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause: ${alt}` : `Play: ${alt}`}
        className={`label absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-ink/75 px-3 py-2 text-paper backdrop-blur transition-opacity focus-visible:opacity-100 ${
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        <span aria-hidden className={`h-2 w-2 rounded-full ${playing ? "bg-accent" : "bg-paper/60"}`} />
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
