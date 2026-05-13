type WordmarkSize = "topbar" | "display";

export function ProhyroxWordmark({
  size = "topbar",
  className,
}: {
  size?: WordmarkSize;
  className?: string;
}) {
  return (
    <span
      className={`prohyrox-wm prohyrox-wm--${size}${className ? ` ${className}` : ""}`}
      aria-label="Prohyrox"
    >
      <span aria-hidden="true">PR</span>
      <span aria-hidden="true" className="prohyrox-wm__o">
        O
      </span>
      <span aria-hidden="true">HYR</span>
      <span aria-hidden="true" className="prohyrox-wm__o prohyrox-wm__o--cut">
        O<span className="prohyrox-wm__cut" />
      </span>
      <span aria-hidden="true">X</span>
    </span>
  );
}
