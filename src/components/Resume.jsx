import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { resume } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Resume() {
  const sectionRef = useRef(null);
  const [viewOpen, setViewOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".resume__card", {
        opacity: 0,
        y: 20,
        duration: 0.5,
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
    if (!viewOpen) return;
    function onKey(e) {
      if (e.key === "Escape") setViewOpen(false);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [viewOpen]);

  return (
    <section id="resume" className="section resume" ref={sectionRef}>
      <div className="section__inner">
        <p className="section__eyebrow">// resume</p>
        <h2 className="section__title">Resume</h2>
        <p className="section__lede">
          View my resume as an image, or download the PDF version.
        </p>

        <div className="resume__card">
          <button
            type="button"
            className="resume__preview"
            onClick={() => setViewOpen(true)}
            aria-label="View resume image"
          >
            <img src={resume.image} alt="Resume preview" loading="lazy" />
            <span className="resume__preview-overlay">
              View full resume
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

          <div className="resume__actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setViewOpen(true)}
            >
              View resume
            </button>
            <a
              href={resume.pdf}
              download="Ugochukwu_Justice_Resume.pdf"
              className="btn btn--primary"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>

      {viewOpen && (
        <div
          className="cert-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Resume full view"
          onClick={() => setViewOpen(false)}
        >
          <div
            className="cert-modal__content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cert-modal__close"
              onClick={() => setViewOpen(false)}
              aria-label="Close full view"
            >
              &times;
            </button>
            <img src={resume.image} alt="Resume full view" />
            <div className="cert-modal__caption">
              <h3>Resume</h3>
              <a
                href={resume.pdf}
                download="Ugochukwu_Justice_Resume.pdf"
                className="btn btn--primary resume__modal-download"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
