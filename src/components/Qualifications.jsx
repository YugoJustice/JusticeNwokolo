import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { qualifications } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Qualifications() {
  const sectionRef = useRef(null);
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cert-row", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Close modal on Escape.
  useEffect(() => {
    if (!activeCert) return;
    function onKey(e) {
      if (e.key === "Escape") setActiveCert(null);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeCert]);

  return (
    <section
      id="qualifications"
      className="section qualifications"
      ref={sectionRef}
    >
      <div className="section__inner">
        <p className="section__eyebrow">// qualifications</p>
        <h2 className="section__title">Certificates &amp; credentials</h2>
        <p className="section__lede">
          Certifications that reflects my continuous growth as a frontend
          developer.
        </p>

        <div className="cert-list">
          {qualifications.map((cert) => (
            <button
              type="button"
              className="cert-row"
              key={cert.id}
              onClick={() => setActiveCert(cert)}
            >
              <div className="cert-row__text">
                <h3 className="cert-row__title">{cert.title}</h3>
                <p className="cert-row__meta">
                  {cert.issuer} · {cert.year}
                </p>
                {cert.description && (
                  <p className="cert-row__description">{cert.description}</p>
                )}
              </div>
              <span className="cert-row__cta">
                View
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 11L11 3M11 3H4M11 3V10"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeCert && (
        <div
          className="cert-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveCert(null)}
        >
          <div
            className="cert-modal__content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cert-modal__close"
              onClick={() => setActiveCert(null)}
              aria-label="Close full view"
            >
              &times;
            </button>
            <img src={activeCert.image} alt={activeCert.title} />
            <div className="cert-modal__caption">
              <h3>{activeCert.title}</h3>
              <p>
                {activeCert.issuer} · {activeCert.year}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
