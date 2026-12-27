import { useId } from "react";
/** Several search fields joined into one bar, like a booking search. */
export function SearchBar({
  label,
  fields,
  submit = "Search",
  onSubmit,
}: {
  label: string;
  fields: { label: string; placeholder?: string; defaultValue?: string; name?: string }[];
  submit?: string;
  onSubmit?: (values: Record<string, string>) => void;
}) {
  const id = useId();
  return (
    <form
      className="ul-searchbar"
      role="search"
      aria-label={label}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(
          Object.fromEntries(
            [...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v)]),
          ),
        );
      }}
    >
      {fields.map((f, i) => (
        <label key={i} htmlFor={id + i}>
          <span>{f.label}</span>
          <input
            id={id + i}
            name={f.name ?? f.label.toLowerCase()}
            placeholder={f.placeholder}
            defaultValue={f.defaultValue}
          />
        </label>
      ))}
      <button className="ul-button" type="submit">
        {submit}
      </button>
    </form>
  );
}
