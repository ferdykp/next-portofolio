import Words from "../components/Words";

const practice = [
  {
    title: "Products",
    body: "Web apps with real users behind them: point of sale with QRIS payments, personal finance, editorial publishing, wedding planning.",
  },
  {
    title: "Operations",
    body: "Internal systems with roles, approvals, signatures and the Excel exports managers actually open. One of them runs across nine cities.",
  },
  {
    title: "Infrastructure & hardware",
    body: "Ubuntu servers, Docker, Nginx and Cloudflare Zero Trust. When a project needs it, sensors, LoRa radios and embedded boards too.",
  },
];

const tools = ["Laravel", "Vue.js", "Next.js", "Node.js", "Tailwind CSS", "MySQL", "PostgreSQL", "Docker", "Nginx", "Ubuntu Server", "Cloudflare Zero Trust", "Python", "C++"];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <p className="eyebrow" data-reveal>About</p>
      <h2 className="visually-hidden" id="about-title">About Ferdy</h2>
      <p className="about-statement" data-scrub-words>
        <Words>I started in telecommunication engineering, wiring sensors and radios. These days I build the software around them: the dashboards, the APIs, the servers, and the tools people use to run a business.</Words>
      </p>

      <div className="practice">
        {practice.map((item) => (
          <div className="practice-item" key={item.title} data-reveal>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>

      <div className="about-foot" data-reveal>
        <ul className="tools" aria-label="Tools I work with">
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <p className="about-edu">Telecommunication Engineering, Politeknik Elektronika Negeri Surabaya, 2024</p>
      </div>
    </section>
  );
}
