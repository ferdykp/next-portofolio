import Words from "./Words";

export default function SectionHead({ eyebrow, id, title, aside }) {
  return (
    <header className="section-head">
      <p className="eyebrow" data-reveal>{eyebrow}</p>
      <h2 className="section-title" id={id} data-reveal-words>
        <Words>{title}</Words>
      </h2>
      {aside && <p className="section-aside" data-reveal>{aside}</p>}
    </header>
  );
}
