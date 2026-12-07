"use client";

import { useEffect, useRef } from "react";
import { flowAngle, seeded } from "./flowField";

/** Wrap an angle difference into [-π, π]. */
const wrap = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));

/**
 * The live current: particles riding the flow field, leaving short trails.
 * - Bends around the cursor (a soft eddy).
 * - Scrolling quickens the flow.
 * - Pauses off-screen and in background tabs. Never mounted with reduced motion.
 */
export default function CurrentCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(document.documentElement);
    const orangeColor = css.getPropertyValue("--color-primary-brand-1").trim() || "#e15929";
    const greenColor = css.getPropertyValue("--color-primary-dark-1").trim() || "#2a462b";

    // Field coordinates match the SVG riverbed (1600x900, "slice" fit).
    const FW = 1600;
    const FH = 900;
    let w = 0, h = 0, scale = 1, ox = 0, oy = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const rnd = seeded(104729);
    type P = { x: number; y: number; age: number; life: number; green: boolean };
    let particles: P[] = [];
    const spawn = (p?: P): P => {
      const q = p ?? ({} as P);
      q.x = -50 + rnd() * FW * 0.95;
      q.y = rnd() * FH;
      q.age = 0;
      q.life = 120 + rnd() * 220;
      q.green = rnd() < 0.25;
      return q;
    };

    function resize() {
      const r = canvas!.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.max(w / FW, h / FH);
      ox = (w - FW * scale) / 2;
      oy = (h - FH * scale) / 2;
      const count = Math.round(Math.min(700, Math.max(160, (w * h) / 1600)));
      particles = Array.from({ length: count }, () => spawn());
      particles.forEach((p) => (p.age = rnd() * p.life)); // stagger
    }

    // Pointer, in field coordinates. Eased so the eddy glides.
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left - ox) / scale;
      pointer.ty = (e.clientY - r.top - oy) / scale;
      pointer.active = true;
    };
    const onLeave = () => (pointer.active = false);

    let scrollBoost = 0;
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      scrollBoost = Math.min(3, scrollBoost + dy * 0.02);
    };

    const LEVELS = 3;
    const buckets: number[][] = Array.from({ length: LEVELS * 2 }, () => []);
    let lastFrame = performance.now();
    let slowFrames = 0;

    let raf = 0;
    let running = false;
    let t = 0;

    function frame() {
      raf = requestAnimationFrame(frame);
      t += 0.016 * (1 + scrollBoost);
      scrollBoost *= 0.94;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      // Fade old trails toward transparent.
      ctx!.globalCompositeOperation = "destination-out";
      ctx!.fillStyle = "rgba(0,0,0,0.07)";
      ctx!.fillRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "source-over";
      ctx!.lineCap = "round";

      const speed = 1.6 * (1 + scrollBoost * 0.8);
      const R = 220;
      // Batched drawing: particles are grouped into a few color/alpha
      // buckets and each bucket is stroked once per frame (6 draw calls,
      // not one per particle).
      for (const b of buckets) b.length = 0;
      for (const p of particles) {
        let a = flowAngle(p.x, p.y, t);
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < R && d > 0.001) {
            // Flow parts around the cursor like water around a stone: steer
            // toward whichever tangent is closer to the current heading.
            const radial = Math.atan2(dy, dx);
            const d1 = wrap(radial + Math.PI / 2 - a);
            const d2 = wrap(radial - Math.PI / 2 - a);
            const k = (1 - d / R) ** 1.5;
            a += (Math.abs(d1) < Math.abs(d2) ? d1 : d2) * k * 0.9;
          }
        }
        const nx = p.x + Math.cos(a) * speed;
        const ny = p.y + Math.sin(a) * speed;
        const fade = Math.sin((p.age / p.life) * Math.PI); // in and out
        const level = Math.min(LEVELS - 1, Math.floor(fade * LEVELS));
        buckets[(p.green ? LEVELS : 0) + level].push(ox + p.x * scale, oy + p.y * scale, ox + nx * scale, oy + ny * scale);
        p.x = nx;
        p.y = ny;
        p.age++;
        if (p.age > p.life || p.x > FW + 60 || p.y < -60 || p.y > FH + 60) spawn(p);
      }
      for (let i = 0; i < buckets.length; i++) {
        const seg = buckets[i];
        if (!seg.length) continue;
        const green = i >= LEVELS;
        const level = (i % LEVELS) + 1;
        ctx!.strokeStyle = green ? greenColor : orangeColor;
        ctx!.globalAlpha = (green ? 0.35 : 0.6) * (level / LEVELS);
        ctx!.lineWidth = green ? 1 : 1.6;
        ctx!.beginPath();
        for (let j = 0; j < seg.length; j += 4) {
          ctx!.moveTo(seg[j], seg[j + 1]);
          ctx!.lineTo(seg[j + 2], seg[j + 3]);
        }
        ctx!.stroke();
      }

      // Adaptive quality: on a slow device, shed particles until frames fit.
      const now = performance.now();
      const dt = now - lastFrame;
      lastFrame = now;
      slowFrames = dt > 24 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 20 && particles.length > 80) {
        particles.length = Math.round(particles.length * 0.75);
        slowFrames = 0;
      }
      ctx!.globalAlpha = 1;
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
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="current-canvas absolute inset-0 h-full w-full" />;
}
