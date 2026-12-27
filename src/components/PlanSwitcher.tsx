import { useId, type ReactNode as Node } from "react";
export function PlanSwitcher({
  monthly,
  annual,
}: {
  monthly: Node;
  annual: Node;
}) {
  const name = useId();
  return (
    <fieldset className="ul-cluster ul-period">
      <legend>Billing period</legend>
      <div className="ul-row">
        <label>
          <input name={name} type="radio" value="month" defaultChecked />{" "}
          Monthly
        </label>
        <label>
          <input name={name} type="radio" value="year" /> Annual
        </label>
      </div>
      <div data-term="month">{monthly}</div>
      <div data-term="year">{annual}</div>
    </fieldset>
  );
}
