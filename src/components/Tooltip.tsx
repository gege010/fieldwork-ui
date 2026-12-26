import {
  cloneElement,
  useId,
  useState,
  type ReactElement,
  type HTMLAttributes,
} from "react";
export function Tooltip({
  tip,
  children,
}: {
  tip: string;
  children: ReactElement<HTMLAttributes<HTMLElement>>;
}) {
  const id = useId(),
    [hidden, hide] = useState(false);
  return (
    <span
      className="ul-tip"
      data-dismissed={hidden || undefined}
      onKeyDown={(e) => e.key === "Escape" && hide(true)}
      onMouseLeave={() => hide(false)}
      onBlur={() => hide(false)}
    >
      {cloneElement(children, { "aria-describedby": id })}
      <span role="tooltip" id={id}>
        {tip}
      </span>
    </span>
  );
}
