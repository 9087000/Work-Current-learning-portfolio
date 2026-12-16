import React, { useEffect, useRef } from "react";

/** Slow-moving "neural network" particles behind the page. */
export default function Background() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    let W, H, pts, raf;
    const init = () => {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      const n = Math.min(70, Math.floor((W * H) / 22000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.fillStyle = "rgba(45,212,191,.7)";
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 140) {
          ctx.strokeStyle = `rgba(56,189,248,${0.16 * (1 - d / 140)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    init();
    addEventListener("resize", init);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", init); };
  }, []);
  return <canvas id="bg" ref={ref} aria-hidden="true" />;
}
