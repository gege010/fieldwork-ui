const paths = {
  check: "M4 12l5 5L20 6",
  close: "M5 5l14 14M5 19L19 5",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2",
  location:
    "M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12M12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6",
};
export function Icon({
  name,
  label,
}: {
  name: keyof typeof paths;
  label?: string;
}) {
  return (
    <svg
      className="ul-symbol"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={!label}
    >
      <path d={paths[name]} />
    </svg>
  );
}
