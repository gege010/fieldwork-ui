import { Button } from "./Button.js";
export function Feedback({
  question,
  action,
  yes = "Yes",
  no = "No",
}: {
  question: string;
  action: string;
  yes?: string;
  no?: string;
}) {
  return (
    <form method="post" action={action}>
      <fieldset className="ul-cluster">
        <legend>{question}</legend>
        <div className="ul-row">
          <Button name="helpful" value="yes" type="submit">
            {yes}
          </Button>
          <Button name="helpful" value="no" type="submit" variant="secondary">
            {no}
          </Button>
        </div>
      </fieldset>
    </form>
  );
}
