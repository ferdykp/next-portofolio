export default function About() {
  return (
    <section className="about-section section-shell motion-section" id="about" aria-labelledby="about-title">
      <div className="section-rail section-rail--light">
        <p className="section-number">02</p>
        <p className="rail-label">About</p>
      </div>
      <div className="about-content">
        <h2 id="about-title">Good software has to work in the real world.</h2>
        <div className="about-bottom">
          <p className="about-copy">
            I&apos;m a software engineer with a background in Telecommunication Engineering. My work moves between product interfaces, internal tools, connected systems, and the infrastructure behind them.
          </p>
          <dl className="about-facts">
            <div>
              <dt>Stack</dt>
              <dd>Laravel, Vue.js, Next.js, Node.js, Tailwind CSS, MySQL, PostgreSQL</dd>
            </div>
            <div>
              <dt>Infrastructure</dt>
              <dd>Ubuntu Server, Docker, Nginx, Cloudflare Zero Trust</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>Politeknik Elektronika Negeri Surabaya, Telecommunication Engineering, 2024</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
