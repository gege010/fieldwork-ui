import { useId, useState } from "react";
/** A one-time code. It is a single input, so paste, SMS autofill and screen readers work. */
export function OtpField({
  label,
  length = 6,
  hint,
  error,
  name,
  defaultValue = "",
  onComplete,
}: {
  label: string;
  length?: number;
  hint?: string;
  error?: string;
  name?: string;
  defaultValue?: string;
  onComplete?: (code: string) => void;
}) {
  const id = useId(),
    clean = (s: string) => s.replace(/\D/g, "").slice(0, length),
    [code, set] = useState(clean(defaultValue));
  return (
    <label className="ul-field ul-otp">
      {label}
      <span>
        <input
          name={name}
          value={code}
          inputMode="numeric"
          autoComplete="one-time-code"
          data-length={length}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? id : undefined}
          onChange={(e) => {
            const next = clean(e.target.value);
            set(next);
            if (next.length === length && next !== code) onComplete?.(next);
          }}
        />
        {Array.from({ length }, (_, i) => (
          <b
            key={i}
            aria-hidden="true"
            data-next={i === Math.min(code.length, length - 1) || undefined}
          >
            {code[i] ?? ""}
          </b>
        ))}
      </span>
      {(error || hint) && (
        <small id={id} role={error ? "alert" : undefined}>
          {error || hint}
        </small>
      )}
    </label>
  );
}
