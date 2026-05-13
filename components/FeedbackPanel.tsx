"use client";

import { ReactNode, useRef, useState } from "react";
import { MobileTopBar } from "@/components/MobileTopBar";
import { Stripes3Black } from "@/components/Stripes3Black";

export type FeedbackPanelProps = {
  /** Title shown in the kicker line (e.g. "SÉRIE 04 DE 04 · SUPINO RETO"). */
  contextLine: string;
  /** Bottom-of-header detail line (last set summary). */
  detailLine: string;
  /** Called when the user submits feedback. */
  onSave: () => void;
  /** If provided, a × close button appears in the top bar. */
  onClose?: () => void;
};

export function FeedbackPanel({
  contextLine,
  detailLine,
  onSave,
  onClose,
}: FeedbackPanelProps) {
  const [rpe, setRpe] = useState(6);
  const [note, setNote] = useState("");
  const trackRef = useRef<HTMLDivElement>(null);

  function valueFromClientX(clientX: number) {
    const el = trackRef.current;
    if (!el) return rpe;
    const r = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    return Math.round(1 + pct * 9);
  }
  function startDrag(e: React.MouseEvent | React.TouchEvent) {
    e.preventDefault();
    const move = (ev: MouseEvent | TouchEvent) => {
      const x =
        "touches" in ev ? ev.touches[0].clientX : (ev as MouseEvent).clientX;
      setRpe(valueFromClientX(x));
    };
    const up = () => {
      window.removeEventListener("mousemove", move as EventListener);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move as EventListener);
      window.removeEventListener("touchend", up);
    };
    window.addEventListener("mousemove", move as EventListener);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move as EventListener, {
      passive: false,
    });
    window.addEventListener("touchend", up);
    if ("touches" in e) {
      setRpe(valueFromClientX(e.touches[0].clientX));
    } else {
      setRpe(valueFromClientX(e.clientX));
    }
  }

  return (
    <div className="forge">
      <MobileTopBar
        left={
          onClose ? (
            <span className="back-chev" onClick={onClose}>
              ×
            </span>
          ) : null
        }
        title="FEEDBACK"
        right={null}
      />

      <div className="screen-body">
        <div className="screen-scroll">
          <div className="fb-header">
            <div className="label-micro" style={{ marginBottom: 10 }}>
              {contextLine}
            </div>
            <div className="ask">
              COMO
              <br />
              FOI?
            </div>
            <div className="ex">{detailLine}</div>
          </div>

          <Stripes3Black style={{ margin: "8px 16px 0" }} />

          <div className="feedback-section">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 14,
              }}
            >
              <h4 style={{ marginBottom: 0 }}>NÍVEL DE DIFICULDADE</h4>
              <div
                style={{ display: "inline-flex", alignItems: "baseline", gap: 6 }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {String(rpe).padStart(2, "0")}
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: "var(--fg-muted)",
                    letterSpacing: "0.1em",
                  }}
                >
                  / 10
                </span>
              </div>
            </div>

            <div
              ref={trackRef}
              onMouseDown={startDrag}
              onTouchStart={startDrag}
              style={{
                position: "relative",
                height: 44,
                cursor: "grab",
                userSelect: "none",
                touchAction: "none",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 20,
                  height: 4,
                  background: "var(--c-neutral-200)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${((rpe - 1) / 9) * 100}%`,
                    background: "#000",
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 16,
                  height: 12,
                  pointerEvents: "none",
                }}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <span
                    key={n}
                    style={{
                      position: "absolute",
                      left: `calc(${((n - 1) / 9) * 100}% - 0.5px)`,
                      top: 0,
                      width: 1,
                      height: 12,
                      background: n === rpe ? "transparent" : "#000",
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  position: "absolute",
                  left: `calc(${((rpe - 1) / 9) * 100}% - 9px)`,
                  top: 8,
                  width: 18,
                  height: 28,
                  background: "#000",
                  border: "2px solid #000",
                  pointerEvents: "none",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 6,
              }}
            >
              <span
                className="mono"
                style={{
                  fontSize: 9,
                  color: "var(--fg-muted)",
                  letterSpacing: "0.05em",
                }}
              >
                01
              </span>
              <span
                className="mono"
                style={{
                  fontSize: 9,
                  color: "var(--fg-muted)",
                  letterSpacing: "0.05em",
                }}
              >
                05
              </span>
              <span
                className="mono"
                style={{
                  fontSize: 9,
                  color: "var(--fg-muted)",
                  letterSpacing: "0.05em",
                }}
              >
                10
              </span>
            </div>
          </div>

          <div className="feedback-section" style={{ borderBottom: "none" }}>
            <h4>COMENTÁRIO</h4>
            <div
              className="label-micro"
              style={{ marginBottom: 10, color: "var(--fg-muted)" }}
            >
              REGISTRE LESÕES, ESTALOS, TRAVAS OU ALERTAS DA SESSÃO
            </div>
            <textarea
              className="composer"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="EX: PINÇADA NO OMBRO DIREITO NO 2º SET..."
            />
            <div
              className="label-micro"
              style={{ marginTop: 8, color: "var(--fg-muted)" }}
            >
              ENVIA UM ALERTA À LARISSA SE FOR DOR AGUDA
            </div>
          </div>

          <div style={{ height: 8 }} />
        </div>
      </div>

      <div className="cta-bar">
        <button
          className="btn-solid"
          onClick={onSave}
          style={{ background: "#000", color: "#fff", border: "1px solid #000" }}
        >
          <span>SALVAR</span>
          <span className="chev2">»</span>
        </button>
      </div>
    </div>
  );
}
