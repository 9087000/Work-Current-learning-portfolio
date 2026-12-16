import React from "react";

const Html = ({ as: T = "p", html, ...rest }) => <T {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
const Tags = ({ items, className = "" }) => (
  <div className={`tags ${className}`}>{items.map((t) => <span key={t}>{t}</span>)}</div>
);

export function About({ p }) {
  return (
    <>
      <div className="about-grid">{p.about.map((t, i) => <Html key={i} html={t} />)}</div>
      <Tags items={p.stack} className="stack" />
    </>
  );
}

export function Experience({ p }) {
  return (
    <>
      <div className="timeline">
        {p.experience.map((e) => (
          <article className="tl-item" key={e.role + e.period}>
            <div className="tl-dot" />
            <div className="tl-card">
              <header><h3>{e.role}</h3><span className="when">{e.company} · {e.period}</span></header>
              <p className="client">{e.client}</p>
              <ul>{e.points.map((pt, i) => <Html as="li" key={i} html={pt} />)}</ul>
              <Tags items={e.tags} />
            </div>
          </article>
        ))}
      </div>
      <p className="note">Education: {p.education}</p>
    </>
  );
}

export function Projects({ p }) {
  const card = (x) => (
    <article className="card tilt" key={x.name}>
      <div className={`badge${x.alt ? " alt" : ""}`}>{x.badge}</div>
      {x.client && <p className="client">{x.client}</p>}
      <h3>{x.name}</h3>
      <p>{x.text}</p>
      {x.small && <p className="sm">{x.small}</p>}
      <Tags items={x.tags} />
      {x.link && <a className="link-out" href={x.link} target="_blank" rel="noopener noreferrer">View on GitHub &rarr;</a>}
    </article>
  );
  return (
    <>
      <h3 className="group">Professional projects</h3>
      <div className="cards">{p.workProjects.map(card)}</div>
      <h3 className="group">Personal projects</h3>
      <div className="cards">{p.projects.map(card)}</div>
      <p className="note">Professional projects are summarised from my work history; confidential client details are left out.</p>
    </>
  );
}

export function Problems({ p }) {
  return (
    <div className="problems">
      {p.problems.map((x) => (
        <article className="prob tilt" key={x.title}>
          <div className="ptag">{x.tag}</div>
          <h3>{x.title}</h3>
          <div className="pflow">
            <div><small>Problem</small><p>{x.problem}</p></div>
            <div className="arrow">&#10140;</div>
            <div><small>{x.solutionLabel}</small><p>{x.solution}</p></div>
          </div>
          <Tags items={x.tags} />
        </article>
      ))}
    </div>
  );
}

export function Learning({ p }) {
  return (
    <>
      <div className="pipeline">
        {p.pipeline.map((n, i) => (
          <React.Fragment key={n.title}>
            <div className="node"><i>{n.n}</i><b>{n.title}</b><small>{n.sub}</small></div>
            {i < p.pipeline.length - 1 && <div className="link" />}
          </React.Fragment>
        ))}
        <div className="packet" />
      </div>
      <div className="bars">
        {p.learning.map((b) => (
          <div className="bar" key={b.label}>
            <span>{b.label} <em>{b.status}</em></span>
            <i style={{ "--w": b.value + "%" }} />
          </div>
        ))}
      </div>
      <p className="note">Bars show where I'm heading this year, not a test score.</p>
    </>
  );
}

export function Careers({ p }) {
  return (
    <>
      <div className="paths">
        {p.careers.map((c) => (
          <article className={`path tilt${c.hot ? " hot" : ""}`} key={c.title}>
            <div className={`pill${c.hot ? "" : " alt"}`}>{c.pill}</div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <ul>{c.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="phases">
        {p.phases.map((ph) => (
          <div className="phase" key={ph.label}><b>{ph.label}</b><span>{ph.text}</span></div>
        ))}
      </div>
    </>
  );
}

export function Contact({ p }) {
  return (
    <div className="contact">
      <p>Hiring for a Java Spring Boot role, or need a website or backend built? I'd love to hear about it.</p>
      <div className="hero-cta">
        <a className="btn primary" href={`mailto:${p.email}`}>{p.email}</a>
        <a className="btn ghost" href={p.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="btn ghost" href={p.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="btn ghost" href={p.links.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a>
      </div>
    </div>
  );
}
