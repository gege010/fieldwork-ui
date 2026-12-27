import type { ReactNode as Node } from "react";
import { Accordion } from "./Accordion.js";
/** Real questions with full answers, and a way to ask one that is missing. */
export function Faq({
  title,
  items,
  children,
}: {
  title: string;
  items: { question: string; answer: Node }[];
  /** Where to go when the answer is not here. */
  children?: Node;
}) {
  return (
    <section className="ul-faq">
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <div>
        {items.map((i) => (
          <Accordion key={i.question} title={i.question}>
            <div className="ul-muted">{i.answer}</div>
          </Accordion>
        ))}
      </div>
    </section>
  );
}
