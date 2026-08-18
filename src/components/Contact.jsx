import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sent

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact__reveal", {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Opens the visitor's email client pre-filled with the message.
    // Swap this for a form service (e.g. Formspree) if you'd rather
    // not rely on mailto.
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className="section__inner contact__inner">
        <div className="contact__intro">
          <p className="section__eyebrow contact__reveal">// contact</p>
          <h2 className="section__title contact__reveal">
            Let's work together
          </h2>
          <p className="section__lede contact__reveal">
            Have a project in mind, collaboration, or opportunity? My inbox is
            open.
          </p>

          <div className="contact__details contact__reveal">
            <a href={`mailto:${profile.email}`} className="contact__email">
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="contact__phone"
            >
              {profile.phone}
            </a>

            <span className="contact__location">{profile.location}</span>
          </div>

          <div className="contact__socials contact__reveal">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="contact__social"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact__form contact__reveal" onSubmit={handleSubmit}>
          <label className="contact__field">
            <span>Name</span>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="name"
            />
          </label>

          <label className="contact__field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="john2@mail.com"
            />
          </label>

          <label className="contact__field">
            <span>Message</span>
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
            />
          </label>

          <button type="submit" className="btn btn--primary contact__submit">
            {status === "sent" ? "Opening email client…" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
