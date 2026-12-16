import React from "react";
import useProfile from "./useProfile.js";
import Background from "./components/Background.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import { About, Experience, Projects, Problems, Learning, Careers, Contact } from "./components/Sections.jsx";

export default function App() {
  const { profile: p, source } = useProfile();
  return (
    <>
      <Background />
      <Nav initials={p.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()} />
      <main id="top">
        <Hero p={p} />
        <Section id="about" num="01" title="About"><About p={p} /></Section>
        <Section id="experience" num="02" title="Experience"><Experience p={p} /></Section>
        <Section id="projects" num="03" title="Projects"><Projects p={p} /></Section>
        <Section id="problems" num="04" title="Real-world problems I'm solving"
          sub="I pick problems people actually have, then build the smallest system that fixes them properly."><Problems p={p} /></Section>
        <Section id="learning" num="05" title="What I'm exploring & learning"
          sub="Roadmap for 2027 — the path from Java full stack to MLOps and AI."><Learning p={p} /></Section>
        <Section id="careers" num="06" title="Career exploration"
          sub="Java full stack is my base. These are the directions I'm testing against my experience before I commit."><Careers p={p} /></Section>
        <Section id="contact" num="07" title="Let's talk"><Contact p={p} /></Section>
      </main>
      <footer>{p.name} · Built with React + Spring Boot · {new Date().getFullYear()}
        <span className="src" title="Where this page's data came from"> · data: {source}</span>
      </footer>
    </>
  );
}
