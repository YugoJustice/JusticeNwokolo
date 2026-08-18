import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { about, profile } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about__reveal", {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="section__inner about__inner">
        <div className="about__photo about__reveal">
          <div className="about__photo-frame">
            <img src={profile.photo} alt={profile.name} />
          </div>
        </div>

        <div className="about__content">
          <p className="section__eyebrow about__reveal">// about</p>
          <h2 className="section__title about__reveal">{about.heading}</h2>

          {about.paragraphs.map((p, i) => (
            <p className="about__paragraph about__reveal" key={i}>
              {p}
            </p>
          ))}

          <dl className="about__highlights about__reveal">
            {about.highlights.map((h) => (
              <div className="about__highlight" key={h.label}>
                <dt>{h.label}</dt>
                <dd>{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
