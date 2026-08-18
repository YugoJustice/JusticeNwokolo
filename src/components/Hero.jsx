import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "../data/content";
import ParticleBackground from "./ParticleBackground";

export default function Hero() {
  const lineRefs = useRef([]);
  lineRefs.current = [];

  const addLineRef = (el) => {
    if (el && !lineRefs.current.includes(el)) lineRefs.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.from(".hero__eyebrow", { opacity: 0, y: -12, duration: 0.5 })
        .from(".hero__name", { opacity: 0, y: 24, duration: 0.7 }, "-=0.2")
        .from(".hero__role", { opacity: 0, y: 16, duration: 0.6 }, "-=0.4")
        .from(
          ".hero__photo-frame",
          { opacity: 0, scale: 0.9, duration: 0.7 },
          "-=0.6",
        )
        .from(
          lineRefs.current,
          { opacity: 0, x: -12, duration: 0.35, stagger: 0.12 },
          "-=0.3",
        )
        .from(
          ".hero__cta",
          { opacity: 0, y: 16, duration: 0.5, stagger: 0.1 },
          "-=0.2",
        );
    });

    return () => ctx.revert();
  }, []);

  function handleNav(e, href) {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="home" className="hero">
      <ParticleBackground />
      <div className="hero__inner">
        <div className="hero__text">
          <p className="hero__eyebrow">
            // Building Modern Digital Experiences
          </p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>

          <div className="hero__terminal">
            <div className="hero__terminal-bar">
              <span className="dot dot--red" />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
              <span className="hero__terminal-title">about-me.js</span>
            </div>
            <pre className="hero__terminal-body">
              {profile.terminalLines.map((line, i) => (
                <span key={i} className="hero__terminal-line" ref={addLineRef}>
                  {line}
                </span>
              ))}
            </pre>
          </div>

          <div className="hero__actions">
            <a
              href="#projects"
              className="btn btn--primary hero__cta"
              onClick={(e) => handleNav(e, "#projects")}
            >
              View my work
            </a>
            <a
              href="#contact"
              className="btn btn--ghost hero__cta"
              onClick={(e) => handleNav(e, "#contact")}
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero__photo-frame">
          <div className="hero__photo-glow" />
          <img src={profile.photo} alt={profile.name} className="hero__photo" />
        </div>
      </div>

      <a
        href="#about"
        className="hero__scroll-hint"
        onClick={(e) => handleNav(e, "#about")}
        aria-label="Scroll to about section"
      >
        <span className="hero__scroll-line" />
        scroll
      </a>
    </section>
  );
}
