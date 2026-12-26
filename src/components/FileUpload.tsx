import { useId, useState, type ComponentPropsWithoutRef as Props } from "react";
const size = (n: number) =>
  n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`;
export function FileUpload({
  label,
  hint,
  files: initial = [],
  ...props
}: Props<"input"> & {
  label: string;
  hint?: string;
  files?: { name: string; size: number }[];
}) {
  const id = useId(),
    [files, setFiles] = useState(initial);
  return (
    <div className="ul-upload">
      <label className="ul-drop">
        <input
          {...props}
          type="file"
          aria-describedby={hint ? id : undefined}
          onChange={(e) => {
            setFiles([...(e.target.files ?? [])].map((f) => ({ name: f.name, size: f.size })));
            props.onChange?.(e);
          }}
        />
        <span className="ul-drop-mark" aria-hidden="true" />
        <strong>{label}</strong>
        {hint && <small id={id}>{hint}</small>}
      </label>
      <ul className="ul-files" aria-label="Selected files" aria-live="polite">
        {files.map((f) => (
          <li key={f.name}>
            <span>{f.name}</span>
            <small>{size(f.size)}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
