"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Autoplaying, looping project video with a pause/play control
 * (WCAG 2.2.2: moving content longer than 5 seconds must be pausable).
 * Starts paused when the visitor prefers reduced motion.
 */
export default function VideoPreview({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // The onPause handler below updates the button label
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    }
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto px-4 lg:px-12">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        playsInline
        autoPlay
        loop
        muted
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={className}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-3 right-7 lg:right-15 rounded-xs bg-foreground/70 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-background transition-colors duration-300 hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
