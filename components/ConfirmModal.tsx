"use client";

import { ReactNode, useEffect } from "react";

export type ConfirmModalProps = {
  open: boolean;
  title: ReactNode;
  description?: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  /** When true, the confirm button uses the danger accent. */
  destructive?: boolean;
};

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  destructive,
}: ConfirmModalProps) {
  // Close on Escape; lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="confirm-overlay"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
    >
      <div className="confirm-card" onClick={(e) => e.stopPropagation()}>
        <div
          className="stripes-h stripes-3-black"
          style={{ width: 40 }}
        >
          <span />
          <span />
          <span />
        </div>
        <div className="display confirm-title">{title}</div>
        {description && <div className="confirm-desc">{description}</div>}
        <div className="confirm-actions">
          <button className="btn-outline" onClick={onCancel} autoFocus>
            <span style={{ width: "100%", textAlign: "center" }}>
              {cancelLabel}
            </span>
          </button>
          <button
            className={"btn-solid " + (destructive ? "is-danger" : "")}
            onClick={onConfirm}
          >
            <span>{confirmLabel}</span>
            <span className="chev2">»</span>
          </button>
        </div>
      </div>
    </div>
  );
}
