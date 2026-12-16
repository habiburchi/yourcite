export function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 40" width="24" height="40" aria-hidden="true">
      <path
        d={dir === "left" ? "M20 3 4 20l16 17" : "M4 3l16 17L4 37"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
