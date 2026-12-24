// Text that rolls up to a duplicate on hover; the copy is hidden from assistive tech.
export default function RollText({ children }) {
  return (
    <span className="roll">
      <span className="roll-inner">{children}</span>
      <span className="roll-inner roll-copy" aria-hidden="true">{children}</span>
    </span>
  );
}
