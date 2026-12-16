import React, { useCallback, useEffect, useRef } from "react";

const STEPS = 7;
const DUR = 4600;

/** Builds the keyframes for a "walking toward the camera" sequence. */
function walkKeyframes() {
  const kf = [], N = STEPS * 8;
  for (let i = 0; i <= N; i++) {
    const p = i / N;
    const ease = 1 - Math.pow(1 - p, 2.2);          // slows as he arrives
    const scale = 0.28 + 0.72 * ease;
    const phase = p * STEPS * Math.PI;               // one bob per step
    const amp = 22 * (1 - p * 0.85) * (0.4 + scale);
    const y = -Math.abs(Math.sin(phase)) * amp + (1 - ease) * 60;
    const rot = Math.sin(phase) * 2.6 * (1 - p);     // shoulder sway
    const sway = Math.cos(phase) * 10 * (1 - p);
    kf.push({
      offset: p,
      opacity: Math.min(1, p * 8),
      transform: `translate(${sway}px,${y}px) rotate(${rot}deg) scale(${scale})`,
      filter: `blur(${Math.max(0, (1 - p) * 5 - 0.8)}px) drop-shadow(0 ${20 * scale}px 30px rgba(0,0,0,.55))`
    });
  }
  return kf;
}

export default function Avatar() {
  const stage = useRef(null), avatar = useRef(null), photo = useRef(null);
  const streaks = useRef(null), floor = useRef(null);
  const raf = useRef(0);

  const walk = useCallback(() => {
    const av = avatar.current, ph = photo.current, cv = streaks.current, fl = floor.current;
    if (!av || !ph) return;
    cancelAnimationFrame(raf.current);
    av.classList.remove("arrived");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { av.classList.add("arrived"); ph.style.opacity = ""; return; }
    ph.style.opacity = 0;
    const ctx = cv.getContext("2d");
    const stars = Array.from({ length: 110 }, () => ({ a: Math.random() * 6.283, r: Math.random() * 300, v: 0.4 + Math.random() * 1.2 }));
    const t0 = performance.now();
    const draw = (now) => {
      const p = Math.min((now - t0) / DUR, 1);
      const W = (cv.width = cv.clientWidth), H = (cv.height = cv.clientHeight);
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H * 0.45, speed = (1 - p) * 0.9 + 0.03;
      for (const s of stars) {
        s.r += speed * s.v * 14;
        if (s.r > Math.max(W, H) * 0.7) { s.r = 8; s.a = Math.random() * 6.283; }
        const len = s.r * 0.18 * (1 - p) + 2;
        ctx.strokeStyle = `rgba(120,230,255,${0.55 * (1 - p) * Math.min(1, s.r / 120)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(s.a) * s.r, cy + Math.sin(s.a) * s.r);
        ctx.lineTo(cx + Math.cos(s.a) * (s.r - len), cy + Math.sin(s.a) * (s.r - len));
        ctx.stroke();
      }
      fl.style.transform = `scale(${0.25 + 0.75 * (1 - Math.pow(1 - p, 2.2))})`;
      fl.style.opacity = 0.3 + 0.7 * p;
      if (p < 1) raf.current = requestAnimationFrame(draw); else ctx.clearRect(0, 0, W, H);
    };
    raf.current = requestAnimationFrame(draw);
    const anim = ph.animate(walkKeyframes(), { duration: DUR, easing: "linear", fill: "forwards" });
    anim.onfinish = () => { anim.cancel(); ph.style.opacity = ""; av.classList.add("arrived"); };
  }, []);

  useEffect(() => {
    const t = setTimeout(walk, 300);
    const tilt = (x, y) => {
      const r = stage.current.getBoundingClientRect();
      const nx = (x - r.left) / r.width - 0.5, ny = (y - r.top) / r.height - 0.5;
      avatar.current.style.setProperty("--ry", (nx * 22).toFixed(1) + "deg");
      avatar.current.style.setProperty("--rx", (-ny * 14).toFixed(1) + "deg");
    };
    const mm = (e) => tilt(e.clientX, e.clientY);
    const tm = (e) => tilt(e.touches[0].clientX, e.touches[0].clientY);
    addEventListener("mousemove", mm);
    addEventListener("touchmove", tm, { passive: true });
    return () => { clearTimeout(t); cancelAnimationFrame(raf.current); removeEventListener("mousemove", mm); removeEventListener("touchmove", tm); };
  }, [walk]);

  return (
    <div className="stage" ref={stage}>
      <canvas className="streaks" ref={streaks} aria-hidden="true" />
      <div className="ring r1" /><div className="ring r2" /><div className="ring r3" />
      <div className="avatar" ref={avatar} onClick={walk}>
        <img ref={photo} className="photo" src={`${import.meta.env.BASE_URL}img/person.png`} width="820" height="855" alt="Portrait of Mukul Vasanth S in a navy suit" fetchpriority="high" />
        <div className="scan" />
        <span className="chip c1">Spring Boot</span>
        <span className="chip c2">MLOps</span>
        <span className="chip c3">Angular / React</span>
        <span className="chip c4">Python · Data</span>
        <span className="chip c5">AI</span>
      </div>
      <div className="floor" ref={floor} />
      <button className="replay" type="button" onClick={walk}>&#8635; walk again</button>
    </div>
  );
}
