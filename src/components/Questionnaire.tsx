import { useId, useRef, useState } from "react";
/** Asks one question at a time and lets people go back. */
export function Questionnaire({
  label,
  questions,
  back = "Back",
  next = "Next",
  submit = "Send answers",
  required = "Choose an answer to continue",
  onSubmit,
}: {
  label: string;
  questions: {
    title: string;
    hint?: string;
    options: string[];
    multiple?: boolean;
    optional?: boolean;
  }[];
  back?: string;
  next?: string;
  submit?: string;
  required?: string;
  /** One list of chosen options per question. */
  onSubmit?: (answers: string[][]) => void;
}) {
  const id = useId(),
    form = useRef<HTMLFormElement>(null),
    [at, set] = useState(0),
    [error, fail] = useState(false);
  const sets = () => [...form.current!.querySelectorAll("fieldset")],
    chosen = (f: Element) =>
      [...f.querySelectorAll<HTMLInputElement>("input:checked")].map(
        (x) => x.value,
      );
  const go = (i: number) => {
    fail(false);
    set(i);
    requestAnimationFrame(() =>
      sets()[i]?.querySelector<HTMLElement>("legend")?.focus(),
    );
  };
  return (
    <form
      className="ul-questions"
      aria-label={label}
      ref={form}
      data-ul-required={required}
      data-ul-next={`${next}|${submit}`}
      onSubmit={(e) => {
        e.preventDefault();
        if (!questions[at].optional && !chosen(sets()[at]).length)
          return fail(true);
        if (at < questions.length - 1) go(at + 1);
        else onSubmit?.(sets().map(chosen));
      }}
    >
      <output>
        Question {at + 1} of {questions.length}
      </output>
      {questions.map((q, i) => (
        <fieldset
          key={q.title}
          hidden={i !== at}
          data-optional={q.optional || undefined}
          className={q.multiple ? undefined : "ul-radio"}
        >
          <legend tabIndex={-1}>{q.title}</legend>
          {q.hint && <small>{q.hint}</small>}
          {q.options.map((o) => (
            <label key={o} className={q.multiple ? "ul-check" : undefined}>
              <input
                type={q.multiple ? "checkbox" : "radio"}
                name={id + i}
                value={o}
                onChange={() => fail(false)}
              />
              {o}
            </label>
          ))}
        </fieldset>
      ))}
      <p role="alert">{error ? required : ""}</p>
      <div className="ul-row">
        <button
          type="button"
          className="ul-button"
          data-variant="quiet"
          disabled={at === 0}
          onClick={() => go(at - 1)}
        >
          {back}
        </button>
        <button type="submit" className="ul-button">
          {at < questions.length - 1 ? next : submit}
        </button>
      </div>
    </form>
  );
}
