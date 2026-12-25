"use client";

import { useEffect, useRef } from "react";

/* ---------------------------------------------------------------------------
 * Tunables
 * ------------------------------------------------------------------------- */
/** Distance between digits (CSS px). */
const SPACING = 26;
/** Resting digit size, and how much a fully highlighted digit grows (CSS px). */
const BASE_SIZE = 10;
const SIZE_GROWTH = 5;
/** Resting digit opacity (ink colour). */
const BASE_ALPHA = 0.2;
/** Cursor influence radius (CSS px). */
const CURSOR_RADIUS = 170;
/** How far digits are pushed away from the cursor (CSS px). */
const PUSH = 5;
/** Entrance ripple speed (CSS px per ms) and fade length (ms). */
const RIPPLE_SPEED = 1.3;
const RIPPLE_FADE = 450;
/** Where the entrance ripple starts, as a fraction of the canvas (near the name). */
const ORIGIN = { x: 0.18, y: 0.36 } as const;
/** Continuous drift of the whole lattice (CSS px per second). Wraps seamlessly. */
const DRIFT = { x: 9, y: -6 } as const;
/** Gentle per-digit sway so the field "flows" rather than sliding rigidly. */
const SWAY_AMPLITUDE = 3.2;
const SWAY_SPEED = 0.0011;

interface Palette {
  ink: string;
  accent: string;
}

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement);
  return {
    ink: styles.getPropertyValue("--ink").trim() || "#161513",
    accent: styles.getPropertyValue("--accent").trim() || "#0057ff",
  };
}

const smooth = (t: number) => t * t * (3 - 2 * t);
/** Stable pseudo-random 0 or 1 for a lattice cell. */
function digitAt(col: number, row: number): "0" | "1" {
  let h = Math.imul(col, 374761393) + Math.imul(row, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) & 1) === 0 ? "0" : "1";
}

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/**
 * Animated field of binary digits behind the hero.
 *
 * Canvas-drawn (one element, no DOM per digit). The rAF loop only runs while
 * the hero is on screen and the tab is visible. Decorative: aria-hidden and
 * pointer-events: none. With reduced motion it draws a single static frame.
 */
export function BinaryGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const fontFamily = getComputedStyle(canvas).fontFamily;
    let palette = readPalette();
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let inView = true;
    let disposed = false;
    const start = performance.now();

    // Cursor in canvas coordinates, eased toward the real position.
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, strength: 0, target: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(performance.now());
    };

    const draw = (now: number) => {
      const elapsed = reduceMotion ? Number.POSITIVE_INFINITY : now - start;
      ctx.clearRect(0, 0, width, height);

      // Ease cursor position and presence for a weighted, calm follow.
      pointer.x += (pointer.tx - pointer.x) * 0.18;
      pointer.y += (pointer.ty - pointer.y) * 0.18;
      pointer.strength += (pointer.target - pointer.strength) * 0.08;

      const ox = width * ORIGIN.x;
      const oy = height * ORIGIN.y;
      // One extra row/column on each side so the drifting lattice never shows a gap.
      const cols = Math.ceil(width / SPACING) + 3;
      const rows = Math.ceil(height / SPACING) + 3;
      const t = now * 0.00045;

      // Continuous drift, wrapped to one cell so it loops forever without jumps.
      const seconds = reduceMotion ? 0 : now / 1000;
      // Whole cells drifted so far: keeps each digit's value attached to it across wraps.
      const cellsX = Math.floor((seconds * DRIFT.x) / SPACING);
      const cellsY = Math.floor((seconds * DRIFT.y) / SPACING);
      const offsetX = seconds * DRIFT.x - cellsX * SPACING - SPACING;
      const offsetY = seconds * DRIFT.y - cellsY * SPACING - SPACING;
      const swayTime = reduceMotion ? 0 : now * SWAY_SPEED;

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      let currentSize = 0;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const gx = offsetX + col * SPACING;
          const gy = offsetY + row * SPACING;
          // Flowing sway: neighbouring digits move in step, like a soft current.
          let x = gx + Math.sin(gy * 0.018 + swayTime) * SWAY_AMPLITUDE;
          let y = gy + Math.cos(gx * 0.016 + swayTime * 0.8) * SWAY_AMPLITUDE;

          // Entrance: ripple outward from near the name.
          const reveal = clamp01((elapsed - Math.hypot(x - ox, y - oy) / RIPPLE_SPEED) / RIPPLE_FADE);
          if (reveal <= 0) continue;

          // Ambient: a slow diagonal glint sweeping across the grid.
          const wave = reduceMotion ? 0 : Math.pow(Math.max(0, Math.sin(x * 0.006 + y * 0.004 - t)), 14);

          // Cursor: brighten, grow and push nearby digits away.
          let influence = 0;
          if (pointer.strength > 0.01) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance < CURSOR_RADIUS) {
              influence = smooth(1 - distance / CURSOR_RADIUS) * pointer.strength;
              if (distance > 0.001) {
                x += (dx / distance) * PUSH * influence;
                y += (dy / distance) * PUSH * influence;
              }
            }
          }

          const highlight = Math.max(influence, wave * 0.55);
          // Half-pixel steps, so the font is only re-set when the size really changes.
          const size = Math.round((BASE_SIZE + highlight * SIZE_GROWTH) * 2) / 2;
          const alpha = (BASE_ALPHA + highlight * 0.65) * smooth(reveal);

          ctx.globalAlpha = alpha;
          ctx.fillStyle = highlight > 0.04 ? palette.accent : palette.ink;
          if (size !== currentSize) {
            ctx.font = `${size}px ${fontFamily}`;
            currentSize = size;
          }
          ctx.fillText(digitAt(col - cellsX, row - cellsY), x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || reduceMotion || !inView || document.hidden) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      // Snap on first entry so the highlight doesn't sweep in from off-screen.
      if (pointer.target === 0) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.target = 1;
    };
    const onLeave = () => {
      pointer.target = 0;
    };
    const onVisibility = () => (document.hidden ? pause() : play());
    const onScheme = () => {
      palette = readPalette();
      if (!running) draw(performance.now());
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      if (inView) play();
      else pause();
    });
    intersection.observe(canvas);

    if (finePointer && !reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    document.addEventListener("visibilitychange", onVisibility);
    darkQuery.addEventListener("change", onScheme);

    resize();
    play();
    // The static (reduced-motion) frame needs a redraw once the mono font arrives.
    document.fonts
      .load(`${BASE_SIZE}px ${fontFamily}`, "01")
      .then(() => {
        if (!disposed && !running) draw(performance.now());
      })
      .catch(() => {});

    return () => {
      disposed = true;
      pause();
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      darkQuery.removeEventListener("change", onScheme);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full font-mono mask-[radial-gradient(120%_90%_at_20%_30%,black_40%,transparent_85%)]"
    />
  );
}
