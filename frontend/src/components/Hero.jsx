import React, { useEffect, useState } from "react";
import Avatar from "./Avatar.jsx";

function useTyped(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let r = 0, c = 0, del = false, t;
    const tick = () => {
      const w = words[r];
      setText(w.slice(0, c));
      if (!del && c === w.length) { del = true; t = setTimeout(tick, 1400); return; }
      if (del && c === 0) { del = false; r = (r + 1) % words.length; }
      c += del ? -1 : 1;
      t = setTimeout(tick, del ? 35 : 70);
    };
    tick();
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function Counter({ value, decimals = 0, suffix = "" }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t0 = performance.now() + 900;
    let raf;
    const step = (now) => {
      const p = Math.min(Math.max((now - t0) / 1600, 0), 1);
      setV(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <strong>{v.toFixed(decimals)}{v >= value ? suffix : ""}</strong>;
}

export default function Hero({ p }) {
  const typed = useTyped(p.roles);
  const [first, ...rest] = p.name.split(" ");
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="eyebrow"><span className="dot" /> {p.openTo}</p>
        <h1>Hi, I'm <span className="grad">{p.name}</span>.</h1>
        <p className="typed">I build <span id="typed">{typed}</span><span className="caret">|</span></p>
        <p className="lead" dangerouslySetInnerHTML={{ __html: p.lead }} />
        <div className="hero-cta">
          <a className="btn primary" href="#contact">Let's work together</a>
          <a className="btn ghost" href="#projects">See projects</a>
        </div>
        <ul className="stats">
          {p.stats.map((s) => (
            <li key={s.label}>
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <Avatar />
    </section>
  );
}
