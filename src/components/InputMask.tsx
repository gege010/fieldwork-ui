import { Field } from "./Field.js";
/** ASCII digits. Accept plain or grouped input; keep invalid text intact for correction. */
export function InputMask({
  label,
  groups,
  name,
  required = false,
  defaultValue,
}: {
  label: string;
  groups: number[];
  name?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  const total = groups.reduce((a, b) => a + b, 0);
  if (
    !groups.length ||
    total > 64 ||
    !groups.every((n) => Number.isInteger(n) && n > 0)
  )
    throw new RangeError("Expected 1–64 digits");
  const pattern = groups.map((n) => `([0-9]{${n}})`).join("-?");
  return (
    <Field
      label={label}
      name={name}
      defaultValue={defaultValue}
      required={required}
      type="text"
      inputMode="numeric"
      data-ul-mask={groups.join(",")}
      pattern={pattern}
      hint={`Enter ${total} digits, with or without hyphens: ${groups.map((n) => "0".repeat(n)).join("-")}`}
      onBlur={(e) => {
        const field = e.currentTarget;
        const match = field.value.match(new RegExp(`^${pattern}$`));
        if (match) field.value = match.slice(1).join("-");
      }}
    />
  );
}
