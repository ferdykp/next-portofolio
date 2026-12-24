import Image from "next/image";
import RollText from "../components/RollText";
import Words from "../components/Words";

export default function HomeSection() {
  return (
    <section className="hero" id="home" aria-labelledby="home-title">
      <div className="hero-top" data-hero-fade>
        <p>Software engineer based in Jakarta</p>
        <p>Building at Nuctech</p>
      </div>

      <h1 className="hero-title" id="home-title" data-hero-words>
        <span className="hero-line"><Words>Software that keeps</Words></span>
        <span className="hero-line hero-line--muted"><Words>the work moving.</Words></span>
      </h1>

      <div className="hero-bottom">
        <div className="hero-intro" data-hero-fade>
          <p>
            I&apos;m Ferdy. I design and build web products, internal tools and the servers they run on, from a cashier&apos;s screen to a warehouse system used in nine cities.
          </p>
          <div className="hero-actions">
            <a className="pill pill--solid" href="#work"><RollText>See the work</RollText></a>
            <a className="pill" href="#contact"><RollText>Start a project</RollText></a>
          </div>
        </div>

        <figure className="hero-portrait" data-hero-media>
          <div className="hero-portrait-inner" data-parallax>
            <Image
              src="/assets/profile.jpeg"
              alt="Ferdy Kurnia Panggabean standing on a rocky beach"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 760px) 70vw, 24vw"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
