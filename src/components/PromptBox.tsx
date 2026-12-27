import { useId, useState } from "react";
/** A text box for a request, with options under it and one send button. */
export function PromptBox({
  label,
  placeholder,
  options = [],
  optionsLabel = "Options",
  submit = "Send",
  onSubmit,
}: {
  label: string;
  placeholder?: string;
  options?: string[];
  optionsLabel?: string;
  submit?: string;
  onSubmit?: (text: string, option?: string) => void;
}) {
  const id = useId(),
    [text, setText] = useState(""),
    [option, setOption] = useState(options[0]);
  return (
    <form
      className="ul-prompt"
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim()) onSubmit?.(text.trim(), option);
      }}
    >
      <textarea
        aria-label={label}
        rows={3}
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="ul-prompt-bar">
        {options.length > 0 && (
          <fieldset className="ul-chips">
            <legend className="ul-sr">{optionsLabel}</legend>
            {options.map((o) => (
              <label key={o}>
                <input
                  type="radio"
                  name={id + "o"}
                  value={o}
                  checked={o === option}
                  onChange={() => setOption(o)}
                />
                {o}
              </label>
            ))}
          </fieldset>
        )}
        <button className="ul-button" type="submit">
          {submit}
        </button>
      </div>
    </form>
  );
}
