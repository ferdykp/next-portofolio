import Link from "next/link";
import RollText from "./components/RollText";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="case not-found" id="main">
      <p className="eyebrow">Page not found</p>
      <h1 className="case-title">This page doesn&apos;t exist.</h1>
      <p className="case-deck">The link may be old, or the project has moved. The work is still all on the home page.</p>
      <Link className="pill pill--solid not-found-link" href="/"><RollText>Back to home</RollText></Link>
    </main>
  );
}
