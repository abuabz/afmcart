// Scroll effects are declared with these helpers and run by components/scroll-motion.tsx:
//   <div {...move({ y: 60 })}>    drifts as it crosses the screen, and sits in place at the centre
//   <div {...reveal("up", 80)}>   appears once, when it first scrolls into view

export interface Move {
  x?: number; // pixels of travel each way
  y?: number;
  shift?: number; // like y, as a percentage of the element's own height
  rotate?: number; // degrees
  zoom?: number; // constant enlargement, so a photo can drift inside its frame without showing an edge
  grow?: number; // starts this much smaller and reaches full size at the centre
  fromTop?: boolean; // for the first screen: moves away from its place as the page leaves the top
}

export type RevealStyle = "up" | "left" | "right" | "zoom" | "wipe";

export const move = (options: Move) => ({ "data-move": JSON.stringify(options) });
export const reveal = (style: RevealStyle = "up", delay = 0) => ({
  "data-reveal": style,
  style: { "--reveal-delay": `${delay}ms` } as React.CSSProperties,
});

// A photo that slides gently inside its rounded frame
export const drift = move({ shift: 6, zoom: 0.14 });
