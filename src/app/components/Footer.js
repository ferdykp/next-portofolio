import Link from "next/link";
import RollText from "./RollText";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-meta">Ferdy Kurnia Panggabean</p>
        <p className="footer-meta">© {new Date().getFullYear()}</p>
        <Link className="footer-top" href="/#home">
          <RollText>Back to top</RollText>
          <span aria-hidden="true">↑</span>
        </Link>
      </div>
    </footer>
  );
}
