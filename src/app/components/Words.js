import { Fragment } from "react";

// Wraps each word in a mask so motion can slide words up (or fade them on scroll).
// The space sits outside the inline-block mask, where it would otherwise collapse.
export default function Words({ children }) {
  const words = String(children).split(" ");
  return words.map((word, index) => (
    <Fragment key={index}>
      <span className="w"><span className="wi">{word}</span></span>
      {index < words.length - 1 ? " " : null}
    </Fragment>
  ));
}
