import { profile } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  function handleClick(e) {
    e.preventDefault();
    document.querySelector("#home")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <a href="#home" onClick={handleClick} className="footer__brand">
          <span className="nav__brand-bracket">&lt;</span>
          {profile.name}
          <span className="nav__brand-bracket">/&gt;</span>
        </a>
        <p className="footer__copy">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
