"use client";

import { useEffect, useRef } from "react";
import { FIELD_H, FIELD_W, FIELD_X0, FIELD_X1, LINE_STEP, glintColor, lineStyle, lineY, linesFor, type CurrentVariant } from "./flowField";

/**
 * The live current: long lines that flow and bend, and part around the cursor
 * like water around a finger drawn through it.
 *
 * - Resting on the hero, the cursor holds a small parting open. Moving it
 *   widens the parting, which then closes slowly behind it.
 * - The parting stretches downstream (to the right), like a wake.
 * - Lines are pushed apart without ever being pushed across each other.
 * - Scrolling quickens the flow. Pauses off-screen and in background tabs.
 *   Never mounted with reduced motion.
 */

// Parting shape, in field units.
const PART_HEIGHT = 95; // how far above and below the cursor lines are moved
const WAKE_UPSTREAM = 170;
const WAKE_DOWNSTREAM = 420;
// Strongest push. Must stay below ~2.2 × PART_HEIGHT so lines never cross.
const PART_MAX = 190;

export default function CurrentCanvas({ variant = "home" }: { variant?: CurrentVariant }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(document.documentElement);
    const orangeColor = css.getPropertyValue("--color-primary-brand-1").trim() || "#e15929";
    const greenColor = css.getPropertyValue("--color-primary-dark-1").trim() || "#2a462b";

    const lines = linesFor(variant);
    const styles = lines.map((l) => lineStyle(l, variant, { orange: orangeColor, green: greenColor }));
    const glint = glintColor(variant);
    let step = LINE_STEP;
    const maxPoints = Math.ceil((FIELD_X1 - FIELD_X0) / LINE_STEP) + 2;
    const xs = new Float32Array(maxPoints);
    const ys = new Float32Array(maxPoints);

    let w = 0, h = 0, scale = 1, ox = 0, oy = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      const r = canvas!.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.max(w / FIELD_W, h / FIELD_H);
      ox = (w - FIELD_W * scale) / 2;
      oy = (h - FIELD_H * scale) / 2;
    }

    // Pointer in field coordinates. The parting follows it with a lag, so it glides.
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false, placed: false };
    let travel = 0; // eased pointer speed, field units per frame
    let strength = 0; // 0 = closed, 1 = fully parted
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left - ox) / scale;
      pointer.ty = (e.clientY - r.top - oy) / scale;
      if (!pointer.placed) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
        pointer.placed = true;
      }
      pointer.active = true;
    };
    const onLeave = () => (pointer.active = false);
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") pointer.active = false;
    };

    let scrollBoost = 0;
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      scrollBoost = Math.min(3, scrollBoost + dy * 0.02);
    };

    let raf = 0;
    let running = false;
    let t = 0;
    let lastFrame = performance.now();
    let slowFrames = 0;

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(50, now - lastFrame);
      lastFrame = now;
      t += (dt / 1000) * (1 + scrollBoost);
      scrollBoost *= 0.94;

      // Ease the parting toward the pointer and track how fast it moves.
      const px0 = pointer.x;
      const py0 = pointer.y;
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      travel += (Math.hypot(pointer.x - px0, pointer.y - py0) - travel) * 0.1;
      const target = pointer.active ? Math.min(1, 0.5 + travel * 0.05) : 0;
      strength += (target - strength) * (target > strength ? 0.1 : 0.025);
      const push = PART_MAX * strength;
      const parting = push > 0.5;

      ctx!.clearRect(0, 0, w, h);
      ctx!.lineCap = "round";
      ctx!.lineJoin = "round";
      const count = Math.ceil((FIELD_X1 - FIELD_X0) / step) + 1;

      for (let li = 0; li < lines.length; li++) {
        const line = lines[li];
        for (let j = 0; j < count; j++) {
          const x = Math.min(FIELD_X1, FIELD_X0 + j * step);
          let y = lineY(line, x, t);
          if (parting) {
            const dx = x - pointer.x;
            const sx = dx > 0 ? WAKE_DOWNSTREAM : WAKE_UPSTREAM;
            const g = Math.exp(-(dx * dx) / (2 * sx * sx));
            if (g > 0.003) {
              const u = (y - pointer.y) / PART_HEIGHT;
              y += push * g * u * Math.exp(-(u * u) / 2);
            }
          }
          xs[j] = ox + x * scale;
          ys[j] = oy + y * scale;
        }

        ctx!.beginPath();
        ctx!.moveTo(xs[0], ys[0]);
        for (let j = 1; j < count - 1; j++) {
          ctx!.quadraticCurveTo(xs[j], ys[j], (xs[j] + xs[j + 1]) / 2, (ys[j] + ys[j + 1]) / 2);
        }
        ctx!.lineTo(xs[count - 1], ys[count - 1]);
        ctx!.strokeStyle = styles[li].color;
        ctx!.globalAlpha = styles[li].alpha;
        ctx!.lineWidth = line.width;
        ctx!.stroke();

        // A glint of light carried along some orange lines, showing which
        // way the current runs.
        if (line.glint) {
          const span = FIELD_X1 - FIELD_X0 + 600;
          const gx = ox + (FIELD_X0 - 300 + ((t * 150 + line.phase * 400) % span)) * scale;
          const half = 110 * scale;
          const grad = ctx!.createLinearGradient(gx - half, 0, gx + half, 0);
          grad.addColorStop(0, `rgba(${glint},0)`);
          grad.addColorStop(0.5, `rgba(${glint},1)`);
          grad.addColorStop(1, `rgba(${glint},0)`);
          ctx!.strokeStyle = grad;
          ctx!.globalAlpha = 0.9;
          ctx!.lineWidth = line.width + 0.8;
          ctx!.stroke();
        }
      }
      ctx!.globalAlpha = 1;

      // Adaptive quality: on a slow device, sample the lines more coarsely.
      slowFrames = dt > 24 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 20 && step < 40) {
        step = Math.min(40, step * 1.4);
        slowFrames = 0;
      }
    }

    const start = () => {
      if (running) return;
      running = true;
      lastFrame = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    const onVisibility = () => (document.hidden || !visible ? stop() : start());

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  return <canvas ref={ref} aria-hidden="true" className="current-canvas absolute inset-0 h-full w-full" />;
}
