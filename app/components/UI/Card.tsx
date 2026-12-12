"use client";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import { useInView } from "./useInView";

export default function Card({
  content,
  main,
}: {
  content: {
    title: string;
    slug: string;
    description: string;
    img: string;
    vid?: string;
    brief?: string;
    status?: string;
  };
  main?: boolean;
}) {
  const { ref: cardRef, hasEnteredView } = useInView<HTMLDivElement>(Boolean(main));
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!main) return;

    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const active = entry.isIntersecting;
        setIsActive(active);

        if (active && video.paused) {
          video.play().catch((e) => {
            console.error("Video play failed:", e);
          });
        } else if (!active && !video.paused) {
          video.pause();
          video.currentTime = 0;
        }
      },
      {
        // Trigger when card is in the middle 50% of the viewport
        rootMargin: "-25% 0px -25% 0px",
        threshold: 0.5,
      }
    );

    observer.observe(card);

    return () => {
      observer.disconnect();
      if (!video.paused) {
        video.pause();
      }
    };
  }, [cardRef, main]);

  // Mouse-over animation for non-main cards
  useEffect(() => {
    if (main) return;

    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    const handleMouseEnter = () => {
      if (video.paused) {
        video.play().catch((e) => {
          console.error("Video play failed:", e);
        });
      }
    };

    const handleMouseLeave = () => {
      if (!video.paused) {
        video.pause();
        video.currentTime = 0;
      }
    };

    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cardRef, main]);

  return (
    <div
      ref={cardRef}
      className={
        `group relative flex h-full w-full cursor-pointer flex-col justify-center overflow-hidden rounded-xs ` +
        `transition-[opacity,translate,transform,filter,box-shadow] duration-700 ease-out motion-reduce:transition-none hover:shadow-md ` +
        (hasEnteredView
          ? "translate-y-0 opacity-100 "
          : "translate-y-12 opacity-0 ") +
        (main && isActive ? "brightness-100" : "brightness-90")
      }
    >
      <Link href={"/projects/" + content.slug} className="w-full h-full">
        <div
          className={"absolute -inset-8 bg-cover bg-center blur-3xl opacity-60"}
          style={{ backgroundImage: `url(${content.img})` }}
        />
        <div
          className={
            `absolute inset-0 w-full h-full ` +
            (main
              ? "bg-background/60"
              : " bg-foreground/70")
          }
        />

        {/* Content */}
        <div className="px-2 py-2 md:px-4 md:py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-12 relative items-center justify-center flex z-10 ">
          {content.vid ? (
            <video
              ref={videoRef}
              className="w-full h-auto object-cover rounded-xs overflow-hidden"
              src={content.vid}
              preload="none"
              muted
              playsInline
              poster={content.img}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={content.img}
              alt={`${content.title} website`}
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto object-cover rounded-xs overflow-hidden"
            />
          )}
        </div>
        <div
          className={`px-4 py-1 sm:px-6`}
          style={{ position: "relative", zIndex: 10 }}
        >
          <div className="text-base -mt-2 lg:-mt-6 w-full justify-center flex">
            <div className={`md:text-xl inline-block ` + (main ? "transition-colors duration-600 group-hover:bg-background/60" : "")} >
              <h2
                className={
                  ` px-3 text-sm sm:text-base font-medium` +
                  (main ? " text-foreground font-semibold" : " text-background")
                }
              >
                {content.title}
              </h2>
            </div>
          </div>
          {main && content.brief && (
            <p className="mx-auto max-w-2xl px-3 pt-2 pb-4 text-center text-sm sm:text-base text-foreground/70">
              {content.brief}
              {content.status && (
                <span className="block pt-1 text-xs uppercase tracking-[0.2em] text-foreground/60">
                  {content.status}
                </span>
              )}
            </p>
          )}
        </div>
      </Link>
    </div>
  );
}
