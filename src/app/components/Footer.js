import Link from "next/link";
import RollText from "./RollText";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-row">
        <p>© {new Date().getFullYear()} Ferdy Kurnia Panggabean</p>
        <nav className="footer-links" aria-label="Elsewhere">
          <a href="https://www.linkedin.com/in/ferdy-kurnia-panggabean-4146631b8/" target="_blank" rel="noreferrer"><RollText>LinkedIn</RollText></a>
          <a href="https://github.com/ferdykp" target="_blank" rel="noreferrer"><RollText>GitHub</RollText></a>
          <a href="mailto:kpferdy@gmail.com"><RollText>Email</RollText></a>
        </nav>
        <Link className="footer-top" href="/#home"><RollText>Back to top ↑</RollText></Link>
      </div>
      <div className="footer-mark-wrap" aria-hidden="true">
        <p className="footer-mark" data-footer-mark>Ferdy Kurnia</p>
      </div>
    </footer>
  );
}
