import { CSSProperties } from "react";

export function Stripes3Black({ style }: { style?: CSSProperties }) {
  return (
    <div className="stripes-h stripes-3-black" style={style}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}
