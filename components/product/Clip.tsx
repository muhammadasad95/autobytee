"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short silent loop. The still picture is always there (it is the only thing
 * shown for people who ask for less motion). The video file is fetched only when
 * the picture is near the screen, and it pauses when it scrolls away. Because the
 * box keeps its shape, nothing jumps when the video arrives.
 */
export function Clip({ name, width, height, alt, className = "", position = "50% 50%" }: { name: string; width: number; height: number; alt: string; className?: string; position?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [calm, setCalm] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false); // the visitor pressed pause
  const [big, setBig] = useState(false); // screens 768 px and wider get the sharper file

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setCalm(m.matches);
    setBig(window.matchMedia("(min-width: 768px)").matches);
    const on = () => setCalm(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el || calm) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setNear(true);
        const v = vid.current;
        if (v) {
          if (e.isIntersecting && !held) v.play().catch(() => {});
          else v.pause();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [calm, held]);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) {
      setHeld(false);
      v.play().catch(() => {});
    } else {
      setHeld(true);
      v.pause();
    }
  };

  return (
    <div ref={box} className={`relative overflow-hidden bg-raised ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <picture>
        <source media="(min-width: 768px)" type="image/avif" srcSet={`/videos/${name}-poster-hd.avif`} />
        <source media="(min-width: 768px)" type="image/webp" srcSet={`/videos/${name}-poster-hd.webp`} />
        <source type="image/avif" srcSet={`/videos/${name}-poster.avif`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/videos/${name}-poster.webp`} alt={alt} width={width} height={height} decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
      </picture>
      {near && !calm && (
        <>
          <video
            ref={vid}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: position }}
            src={`/videos/${name}${big ? "-hd" : ""}.mp4`}
            poster={`/videos/${name}-poster${big ? "-hd" : ""}.webp`}
            muted
            loop
            playsInline
            autoPlay
            key={big ? "hd" : "sd"}
            preload="metadata"
            aria-hidden="true"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause the moving picture" : "Play the moving picture"}
            className="absolute bottom-2 right-2 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.4" height="12" rx="1" fill="currentColor" /><rect x="8.6" y="1" width="3.4" height="12" rx="1" fill="currentColor" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
            )}
          </button>
        </>
      )}
    </div>
  );
}
