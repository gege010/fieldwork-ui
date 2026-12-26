export function Bad({ go }: { go: () => void }) {
  return (
    <div onClick={() => go()} className="tile">
      <img src="a.png" />
      <button onClick={go}>Run</button>
    </div>
  );
}
