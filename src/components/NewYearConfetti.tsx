"use client";

import { useEffect, useRef } from "react";

// Where each piece falls: along the top and the sides, clear of the text in the middle
const PIECES = [
  { x: 24, y: 22, turn: -20 },
  { x: 58, y: 44, turn: 35 },
  { x: 20, y: 68, turn: 60 },
  { x: 90, y: 16, turn: 12 },
  { x: 126, y: 28, turn: -40 },
  { x: 164, y: 14, turn: 25 },
  { x: 200, y: 28, turn: 70 },
  { x: 236, y: 16, turn: -15 },
  { x: 264, y: 44, turn: 40 },
  { x: 298, y: 24, turn: -55 },
  { x: 302, y: 70, turn: 15 },
];
const COLORS = ["fill-pine-500", "fill-gold-400", "fill-celeste-400"];

// The same ones for the animation, in the only format the library takes
const SHOW_COLORS = ["#2d7d55", "#d9b85c", "#74acdf"];

// The still pieces, and the animation over the whole screen. The browser draws an open dialog above
// everything else, so the canvas has to be inside it.
export function NewYearConfetti() {
  const canvas = useRef<HTMLCanvasElement>(null);

  // One cannon on each side, fired twice
  useEffect(() => {
    let unmounted = false;
    let stop: (() => void) | undefined;

    import("canvas-confetti")
      .then(({ default: library }) => {
        if (unmounted || !canvas.current) return;
        const confetti = library.create(canvas.current, { resize: true, disableForReducedMotion: true });
        const shoot = () => {
          // Fewer and slower on a phone: they stay on the screen and the text can be read
          const particleCount = window.innerWidth < 640 ? 35 : 70;
          const startVelocity = Math.min(65, 25 + window.innerWidth / 30);
          const shot = { particleCount, spread: 65, startVelocity, colors: SHOW_COLORS };
          void confetti({ ...shot, angle: 60, origin: { x: 0, y: 0.75 } });
          void confetti({ ...shot, angle: 120, origin: { x: 1, y: 0.75 } });
        };
        shoot();
        const secondShot = setTimeout(shoot, 700);
        stop = () => {
          clearTimeout(secondShot);
          confetti.reset();
        };
      })
      // Not loaded (offline, say): the greeting is complete without it
      .catch(() => undefined);

    return () => {
      unmounted = true;
      stop?.();
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-10 h-full w-full" />
      <svg
        aria-hidden
        viewBox="0 0 320 96"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full"
      >
        {PIECES.map((piece, i) => (
          <rect
            key={piece.x}
            x={piece.x - 5}
            y={piece.y - 2.5}
            width={10}
            height={5}
            rx={1.5}
            transform={`rotate(${piece.turn} ${piece.x} ${piece.y})`}
            className={COLORS[i % COLORS.length]}
          />
        ))}
      </svg>
    </>
  );
}
