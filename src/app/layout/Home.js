import Image from "next/image";
import RollText from "../components/RollText";

export default function HomeSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="home-title">
      <div className="hero-composition">
        <div className="hero-intro">
          <p className="hero-name">Ferdy Kurnia Panggabean</p>
          <p className="hero-role">Software engineer · Jakarta</p>
        </div>
        <h1 className="hero-title" id="home-title">
          <span>Interfaces</span>
          <span>are only</span>
          <span>the start<span className="hero-period">.</span></span>
        </h1>
        <figure className="hero-portrait">
          <Image
            src="/assets/profile.jpeg"
            alt="Ferdy Kurnia Panggabean"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 700px) 200vw, (max-width: 1000px) 68vw, 56vw"
          />
        </figure>
        <p className="hero-description">I build products, internal tools, and the infrastructure behind them.</p>
        <div className="hero-actions">
          <a className="hero-link hero-link--primary" href="#work">
            <RollText>Selected work</RollText>
            <span className="hero-link-icon" aria-hidden="true">↓</span>
          </a>
          <a className="hero-link" href="#contact">
            <RollText>Get in touch</RollText>
          </a>
        </div>
      </div>
    </section>
  );
}
