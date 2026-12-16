import React, { useEffect, useRef, useState } from "react";

export default function Section({ id, num, title, sub, children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.12 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id={id} ref={ref} className={`sec reveal${shown ? " in" : ""}`}>
      <h2><span className="num">{num}</span> {title}</h2>
      {sub && <p className="sub">{sub}</p>}
      {children}
    </section>
  );
}
