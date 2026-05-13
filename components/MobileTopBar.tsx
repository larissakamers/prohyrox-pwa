import { ReactNode } from "react";

export function MobileTopBar({
  left,
  title,
  right,
  mono,
}: {
  left?: ReactNode;
  title?: ReactNode;
  right?: ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="mobile-topbar">
      <div className="topbar-side">{left}</div>
      <div className={mono ? "topbar-mono" : "topbar-title"}>{title}</div>
      <div className="topbar-side right">{right}</div>
    </div>
  );
}
