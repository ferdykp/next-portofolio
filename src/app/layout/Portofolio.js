import SectionHead from "../components/SectionHead";
import WorkIndex from "../components/WorkIndex";

export default function Portofolio() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <SectionHead
        eyebrow="Selected work"
        id="work-title"
        title="Built for people who use it every day."
        aside="Products, internal systems and connected devices. Some for paying customers, some for teams on the floor, a few for research."
      />
      <WorkIndex />
    </section>
  );
}
