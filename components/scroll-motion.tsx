"use client";

import { useEffect } from "react";
import type { Move } from "@/lib/motion";

interface Item {
  el: HTMLElement;
  move?: Move;
  words?: HTMLElement[];
  top: number;
  height: number;
  linked?: Animation; // set when the browser runs this item itself
  linkedKey?: string;
}

// ScrollTimeline is newer than the TypeScript definitions this project uses
type ScrollTimelineConstructor = new (options: { source: Element; axis: "block" }) => AnimationTimeline;

// Runs every scroll effect on the page from one loop, so a frame never does the same work twice.
// Positions are measured only when the layout changes; while scrolling it just writes transforms.
function startMotion() {
  const root = document.documentElement;
  const items = new Map<HTMLElement, Item>();
  const marquees = new Map<HTMLElement, Animation[]>();
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  // On touch screens the browser can tie parallax to the scroll itself, off the main thread, so it never
  // lags behind the finger. With a mouse we draw it here instead, which allows the softer trailing feel.
  const ScrollTimelineClass = (window as unknown as { ScrollTimeline?: ScrollTimelineConstructor }).ScrollTimeline;
  const timeline = !canHover && ScrollTimelineClass ? new ScrollTimelineClass({ source: root, axis: "block" }) : null;
  let screenHeight = root.clientHeight;
  let strength = 1;
  let sideways = 1;
  let shown = window.scrollY; // the scroll position effects are drawn at; it trails the real one slightly
  let wheelTarget: number | null = null;
  let wheelAt = 0;
  let marqueeRate = 1;
  let marqueeShown = 1;
  let frame = 0;
  let last = 0;

  // 1 as the item enters at the bottom, 0 at the centre, -1 as it leaves at the top
  const progressAt = ({ move, top, height }: Item, position: number) =>
    move?.fromTop ? position / screenHeight : (top + height / 2 - position - screenHeight / 2) / ((screenHeight + height) / 2);

  const styleAt = (item: Item, progress: number) => {
    const { x = 0, y = 0, shift = 0, rotate = 0, zoom = 0, grow = 0 } = item.move!;
    const p = Math.min(1, Math.max(-1, progress));
    return {
      translate: `${(x * p * sideways).toFixed(1)}px ${(y * p * strength + (shift / 100) * item.height * p).toFixed(1)}px`,
      ...(rotate ? { rotate: `${(rotate * p).toFixed(2)}deg` } : {}),
      ...(zoom || grow ? { scale: (1 + zoom - grow * Math.max(0, p)).toFixed(4) } : {}),
    };
  };

  const link = (item: Item) => {
    const end = Math.max(1, root.scrollHeight - screenHeight);
    const { top, height, move } = item;
    const turns = move!.fromTop ? [screenHeight] : [top - screenHeight, top + height / 2 - screenHeight / 2, top + height];
    const frames = [0, ...turns.filter((at) => at > 0 && at < end), end].map((at) => ({ offset: at / end, ...styleAt(item, progressAt(item, at)) }));
    const key = JSON.stringify(frames);
    if (key === item.linkedKey) return;
    item.linked?.cancel();
    item.linked = item.el.animate(frames, { timeline, fill: "both" });
    item.linkedKey = key;
  };

  const draw = (item: Item, position: number) => {
    const progress = progressAt(item, position);
    if (progress > 1.2 || progress < -1.2) return;
    if (item.words) {
      const { words } = item;
      const read = (0.72 - progress) / 0.72; // 0 when it enters, 1 a little above the centre
      words.forEach((word, index) => {
        word.style.opacity = Math.min(1, Math.max(0.16, (read * (words.length + 6) - index) / 6)).toFixed(2);
      });
    }
    if (item.move && !timeline) Object.assign(item.el.style, styleAt(item, progress));
  };

  const tick = (now: number) => {
    const elapsed = Math.min(50, now - last || 16);
    last = now;
    if (wheelTarget !== null) {
      const gap = wheelTarget - wheelAt;
      wheelAt = Math.abs(gap) < 0.5 ? wheelTarget : wheelAt + gap * (1 - Math.exp(-elapsed / 110));
      window.scrollTo({ top: wheelAt, behavior: "instant" });
      if (wheelAt === wheelTarget) wheelTarget = null;
    }
    const actual = window.scrollY;
    const gap = actual - shown;
    const before = shown;
    // Jump on page changes and long skips, otherwise ease towards the real position
    shown = Math.abs(gap) < 0.3 || Math.abs(gap) > screenHeight * 2 ? actual : shown + gap * (1 - Math.exp(-elapsed / 90));
    for (const item of items.values()) draw(item, shown);

    const wanted = 1 + Math.min(4, Math.abs(shown - before) / 7);
    marqueeRate += (wanted - marqueeRate) * 0.12;
    const settled = shown === actual && wheelTarget === null && marqueeRate < 1.02;
    if (settled) marqueeRate = 1;
    if (settled || Math.abs(marqueeRate - marqueeShown) > 0.15) {
      marqueeShown = marqueeRate;
      for (const animations of marquees.values()) for (const animation of animations) animation.updatePlaybackRate(marqueeRate);
    }
    frame = settled ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };

  // offsetTop ignores transforms, so effects never disturb their own measurements
  const measure = () => {
    screenHeight = root.clientHeight;
    strength = window.innerWidth < 768 ? 0.6 : 1;
    sideways = window.innerWidth < 768 ? 0.35 : 1; // small enough that headings never leave a phone screen
    for (const item of items.values()) {
      let top = 0;
      for (let node: HTMLElement | null = item.el; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
      item.top = top;
      item.height = item.el.offsetHeight;
    }
    for (const item of items.values()) {
      if (item.move && timeline) link(item);
      draw(item, shown);
    }
  };

  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-seen", "");
        seen.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  const collect = () => {
    for (const el of items.keys()) if (!el.isConnected) items.delete(el);
    for (const el of marquees.keys()) if (!el.isConnected) marquees.delete(el);
    document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((el) => marquees.set(el, el.getAnimations()));
    document.querySelectorAll<HTMLElement>("[data-move], [data-words]").forEach((el) => {
      if (items.has(el)) return;
      const words = el.hasAttribute("data-words") ? [...el.querySelectorAll<HTMLElement>("[data-word]")] : undefined;
      items.set(el, { el, move: el.dataset.move ? JSON.parse(el.dataset.move) : undefined, words, top: 0, height: 0 });
    });
    document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-seen])").forEach((el) => {
      // On the first pass, whatever is already on screen stays as it is
      if (!root.hasAttribute("data-motion") && el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-seen", "");
      else seen.observe(el);
    });
    measure();
  };

  // Mouse wheels move in hard steps, so glide between them. Trackpads and touch are already smooth.
  const onWheel = (event: WheelEvent) => {
    const step = event.deltaMode === 1 ? event.deltaY * 34 : event.deltaY;
    const isWheel = event.deltaMode === 1 || (Math.abs(step) >= 80 && event.deltaX === 0);
    if (event.defaultPrevented || event.ctrlKey || event.shiftKey || !isWheel) {
      wheelTarget = null;
      return;
    }
    for (let node = event.target as HTMLElement | null; node && node !== document.body; node = node.parentElement) {
      if (node.scrollHeight > node.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(node).overflowY)) return;
    }
    event.preventDefault();
    if (wheelTarget === null) wheelAt = window.scrollY;
    const limit = root.scrollHeight - window.innerHeight;
    wheelTarget = Math.min(limit, Math.max(0, (wheelTarget ?? window.scrollY) + step));
    wake();
  };
  const stopGlide = () => {
    wheelTarget = null;
  };

  collect();
  root.setAttribute("data-motion", timeline ? "linked" : "drawn");
  let queued = 0;
  const changes = new MutationObserver(() => {
    queued ||= requestAnimationFrame(() => {
      queued = 0;
      collect();
    });
  });
  changes.observe(document.body, { childList: true, subtree: true });
  const resized = new ResizeObserver(measure);
  resized.observe(document.body);
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("keydown", stopGlide);
  window.addEventListener("pointerdown", stopGlide);
  if (canHover) window.addEventListener("wheel", onWheel, { passive: false });

  return () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(queued);
    changes.disconnect();
    resized.disconnect();
    seen.disconnect();
    window.removeEventListener("scroll", wake);
    window.removeEventListener("keydown", stopGlide);
    window.removeEventListener("pointerdown", stopGlide);
    window.removeEventListener("wheel", onWheel);
    for (const item of items.values()) item.linked?.cancel();
    root.removeAttribute("data-motion");
  };
}

export default function ScrollMotion() {
  useEffect(() => {
    // Shoppers who ask their device for less motion get a still page
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return startMotion();
  }, []);
  return null;
}

// A paragraph whose words light up as it scrolls into reading position
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  return (
    <p data-words="" className={className}>
      {text.split(" ").map((word, index) => (
        <span key={index} data-word="">{word} </span>
      ))}
    </p>
  );
}
