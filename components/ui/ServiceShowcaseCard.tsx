"use client";

import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { ServiceCover } from "@/components/ui/ServiceCover";
import { artBlend } from "@/components/ui/service-surfaces";
import { EASE_FOOTER } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ServiceCover as Cover } from "@/types";

const MotionLink = motion.create(Link);

export type ServiceTone = "blue" | "magenta" | "green" | "violet" | "orange" | "gold";

export const serviceSurfaces: Record<ServiceTone, string> = {
  blue: "radial-gradient(42% 55% at 2% 0%, rgba(18,12,106,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(31,91,255,0.55) 0%, transparent 70%), linear-gradient(90deg, #19C8FF 0%, #1F5BFF 16%, rgba(42,31,214,0.5) 42%, rgba(42,31,214,0) 68%)",
  magenta:
    "radial-gradient(42% 55% at 2% 0%, rgba(74,6,40,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(232,33,111,0.55) 0%, transparent 70%), linear-gradient(90deg, #FF8A6B 0%, #E8216F 16%, rgba(138,11,69,0.5) 42%, rgba(138,11,69,0) 68%)",
  green:
    "radial-gradient(42% 55% at 2% 0%, rgba(3,64,74,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(31,211,176,0.55) 0%, transparent 70%), linear-gradient(90deg, #C8FF6A 0%, #1FD3B0 16%, rgba(6,96,110,0.5) 42%, rgba(6,96,110,0) 68%)",
  violet:
    "radial-gradient(42% 55% at 2% 0%, rgba(34,8,122,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(122,53,255,0.55) 0%, transparent 70%), linear-gradient(90deg, #E07BFF 0%, #7A35FF 16%, rgba(58,15,168,0.5) 42%, rgba(58,15,168,0) 68%)",
  orange:
    "radial-gradient(42% 55% at 2% 0%, rgba(122,18,6,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(255,106,26,0.55) 0%, transparent 70%), linear-gradient(90deg, #FFD23A 0%, #FF6A1A 16%, rgba(179,23,10,0.5) 42%, rgba(179,23,10,0) 68%)",
  gold: "radial-gradient(42% 55% at 2% 0%, rgba(122,50,0,0.6) 0%, transparent 72%), radial-gradient(46% 62% at 12% 100%, rgba(255,176,26,0.55) 0%, transparent 70%), linear-gradient(90deg, #FFF27A 0%, #FFB01A 16%, rgba(138,67,0,0.5) 42%, rgba(138,67,0,0) 68%)",
};

const noopSubscribe = () => () => {};

type ServiceShowcaseCardProps = {
  title: string;
  /** The floating object, used when there is no cover. */
  image: string;
  /** A photo that fills the card behind the title and tags. */
  cover?: Cover;
  chips: string[];
  tone: ServiceTone;
  index: number;
  href?: string;
  /** Text of the pill that follows the cursor. */
  hoverLabel?: string;
  className?: string;
};

export function ServiceShowcaseCard({
  title,
  image,
  cover,
  chips,
  tone,
  index,
  href = "/services",
  hoverLabel = "Explore services",
  className,
}: ServiceShowcaseCardProps) {
  // true on the client only, so the portal target (document.body) exists.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [hovering, setHovering] = useState(false);
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);

  const movePill = (x: number, y: number) => {
    if (pillRef.current) {
      pillRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    }
  };

  const positionPill = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "touch") return;
    pointer.current = { x: event.clientX, y: event.clientY };
    movePill(event.clientX, event.clientY);
    setHovering(true);
  };

  useEffect(() => {
    // Scrolling moves the card under a still pointer without firing pointer events, so
    // re-check what is under the pointer: the pill shows only while it is over this card
    // (and not over a card stacked on top of it), like a custom cursor.
    const sync = () => {
      const card = cardRef.current;
      const point = pointer.current;
      if (!card || !point) return;
      const target = document.elementFromPoint(point.x, point.y);
      setHovering(!!target && card.contains(target));
    };

    const track = (event: globalThis.PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.current = { x: event.clientX, y: event.clientY };
    };

    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      window.removeEventListener("pointermove", track);
      window.removeEventListener("scroll", sync);
    };
  }, []);

  useEffect(() => {
    if (hovering && pointer.current) movePill(pointer.current.x, pointer.current.y);
  }, [hovering]);

  return (
    <MotionLink
      ref={cardRef}
      data-reveal
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 1, ease: EASE_FOOTER }}
      href={href}
      onPointerEnter={positionPill}
      onPointerMove={positionPill}
      onPointerLeave={() => setHovering(false)}
      style={
        {
          "--card-index": index,
          zIndex: index + 1,
        } as CSSProperties
      }
      className={cn(
        "service-grain group isolate block overflow-hidden rounded-[14px] bg-[#05070C] sticky top-[calc(var(--header-height)_+_0.5rem_+_var(--card-index)_*_12px)] lg:top-[calc(var(--header-height)_+_2.5rem_+_var(--card-index)_*_24px)] lg:h-[549px] lg:rounded-[24px]",
        index > 0 && "mt-6 lg:mt-10 xl:mt-[47px]",
        hovering && "cursor-none",
        className,
      )}
    >
      {cover ? (
        <ServiceCover cover={cover} tone={tone} sizes="(min-width: 1280px) 1182px, 94vw" withText />
      ) : (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: serviceSurfaces[tone] }}
        />
      )}

      <div
        className={cn(
          "relative grid gap-7 p-6 sm:p-9 lg:h-full lg:grid-cols-[minmax(0,1fr)_450px] lg:grid-rows-[auto_1fr] lg:gap-10",
          // Without the object to give it height, the photo needs room of its own.
          cover && "min-h-[380px] grid-rows-[auto_1fr] sm:min-h-[440px] lg:min-h-0",
        )}
      >
        <div className="max-w-[460px] lg:col-start-1 lg:row-start-1 lg:max-w-none">
          <h3
            className={cn(
              "text-[26px] font-normal leading-[1.08] tracking-[-0.02em] text-white sm:text-[30px] lg:text-[48px] lg:leading-[1.2]",
              cover && "[text-shadow:0_1px_24px_rgba(2,12,19,0.45)]",
            )}
          >
            {title}
          </h3>
        </div>

        <div
          className={cn("flex flex-col gap-4 lg:contents", cover ? "justify-end" : "items-center")}
        >
          {cover || !image ? null : (
            <div className="relative size-[220px] sm:size-[280px] lg:col-start-2 lg:row-start-1 lg:size-[360px] lg:justify-self-end">
              <Image
                src={image}
                alt=""
                width={900}
                height={900}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 280px, 220px"
                // Float sits on the blended image itself: a transform on a wrapper would isolate
                // it and the black art background would show.
                style={{ animationDelay: `${index * -1.3}s` }}
                className={cn(
                  "float-soft h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none",
                  artBlend(image),
                )}
              />
            </div>
          )}

          <ul
            className={cn(
              "flex max-w-full flex-wrap gap-2.5 lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:justify-end lg:self-end",
              !cover && "justify-center",
            )}
          >
            {chips.map((chip) => (
              <li
                key={chip}
                className={cn(
                  "inline-flex items-center whitespace-nowrap rounded-full border px-4 py-2.5 text-[12px] font-normal leading-[1.2] tracking-[-0.02em] text-white backdrop-blur-[12px] lg:text-[16px]",
                  cover ? "border-white/50 bg-navy/60" : "border-white bg-black/30",
                )}
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {mounted &&
        createPortal(
          <div ref={pillRef} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[100]">
            <div
              className={cn(
                "relative flex h-[30px] items-center rounded-full border border-white/20 bg-[radial-gradient(110%_160%_at_6%_50%,rgba(16,122,128,0.72)_0%,rgba(3,42,56,0.94)_46%,rgba(2,12,19,0.96)_100%)] px-[18px] text-[11.5px] font-semibold leading-none tracking-[-0.01em] whitespace-nowrap text-white shadow-[0_10px_28px_-10px_rgba(0,0,0,0.7)] backdrop-blur-[12px] transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none",
                hovering ? "scale-100 opacity-100" : "scale-50 opacity-0",
              )}
            >
              <span className="relative z-10">{hoverLabel}</span>
              {hovering && <BorderBeam duration={3} />}
            </div>
          </div>,
          document.body,
        )}
    </MotionLink>
  );
}
