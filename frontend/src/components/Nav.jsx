import React from "react";

export default function Nav({ initials }) {
  return (
    <header className="nav">
      <a href="#top" className="brand">{initials || "</>"}</a>
      <nav>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#problems">Problems</a>
        <a href="#learning">Learning</a>
        <a href="#careers">Careers</a>
        <a href="#contact" className="cta-sm">Hire me</a>
      </nav>
    </header>
  );
}
