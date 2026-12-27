/** A file in a message or upload queue, with its state in words. */
export function Attachment({
  name,
  detail,
  state = "ready",
  progress,
  href,
  preview,
  onRemove,
}: {
  name: string;
  /** Size, type or the reason it failed. */
  detail?: string;
  state?: "ready" | "uploading" | "failed";
  progress?: number;
  href?: string;
  /** Image URL for a thumbnail. */
  preview?: string;
  onRemove?: () => void;
}) {
  const type = name.includes(".")
    ? name.split(".").at(-1)!.slice(0, 4)
    : "file";
  return (
    <div className="ul-file" data-state={state}>
      {preview ? (
        <img src={preview} alt="" />
      ) : (
        <i aria-hidden="true">{type}</i>
      )}
      <span>
        {href ? <a href={href}>{name}</a> : <strong>{name}</strong>}
        <small>
          {detail ??
            { ready: "Ready", uploading: "Uploading", failed: "Upload failed" }[
              state
            ]}
        </small>
        {state === "uploading" && (
          <progress
            aria-label={`Uploading ${name}`}
            max={100}
            value={progress}
          />
        )}
      </span>
      {onRemove && (
        <button type="button" aria-label={`Remove ${name}`} onClick={onRemove}>
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}
