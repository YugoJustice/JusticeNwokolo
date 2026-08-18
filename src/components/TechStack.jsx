import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { techStack } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function TechStack() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".tech__chip", {
        opacity: 0,
        y: 16,
        scale: 0.94,
        duration: 0.45,
        stagger: 0.04,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="tech" className="section tech" ref={sectionRef}>
      <div className="section__inner">
        <p className="section__eyebrow">// tech stack</p>
        <h2 className="section__title">Tools I Use</h2>
        <p className="section__lede">
          The languages, frameworks and tools I reach for most, from design
          through to deployment.
        </p>

        <ul className="tech__grid">
          {techStack.map((tech) => (
            <li className="tech__chip" key={tech.name}>
              <span className="tech__chip-dot" />
              <span className="tech__chip-name">{tech.name}</span>
              <span className="tech__chip-category">{tech.category}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
