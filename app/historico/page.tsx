"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import { MobileTopBar } from "@/components/MobileTopBar";
import { BottomTabs } from "@/components/BottomTabs";
import { Stripes3Black } from "@/components/Stripes3Black";
import { SESSIONS } from "@/lib/mock-data";

export default function HistoricoPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("TUDO");

  const filters = ["TUDO", "A", "B", "C", "D", "E", "F"];
  const filtered =
    filter === "TUDO" ? SESSIONS : SESSIONS.filter((s) => s.letter === filter);

  const calendar = [
    [0, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 3, 1, 1],
    [0, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 2, 0, 0, 0],
  ];
  const dayLbls = ["D", "S", "T", "Q", "Q", "S", "S"];

  return (
    <div className="forge">
      <MobileTopBar
        left={<span className="back-chev" onClick={() => router.back()}>«</span>}
        title="HISTÓRICO"
        right={
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.18em",
            }}
          >
            EXPORTAR
          </span>
        }
      />

      <div className="screen-body">
        <div className="screen-scroll">
          <div className="monu" style={{ paddingBottom: 14 }}>
            <div className="label-micro kicker">PROTOCOLO ATIVO</div>
            <div
              className="display display-text"
              style={{ fontSize: 64, lineHeight: 0.9 }}
            >
              21 / 56
              <span
                style={{ fontSize: 22, marginLeft: 10, letterSpacing: "0.04em" }}
              >
                DIAS
              </span>
            </div>
            <div className="sub">
              FORÇA / 04 · 02 FEV → 28 MAR 2026 · 37% CONCLUÍDO
            </div>
            <div
              style={{
                marginTop: 14,
                height: 6,
                background: "var(--c-neutral-200)",
                border: "1px solid #000",
              }}
            >
              <div
                style={{ width: "37%", height: "100%", background: "#000" }}
              />
            </div>
          </div>

          <Stripes3Black style={{ margin: "0 16px 16px" }} />

          <div style={{ padding: "20px 16px 8px" }}>
            <div
              className="label-meta"
              style={{ color: "var(--fg-muted)", marginBottom: 12 }}
            >
              FREQUÊNCIA DE TREINOS
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "auto repeat(7, 1fr)",
                gap: 4,
              }}
            >
              <div />
              {dayLbls.map((d, i) => (
                <div
                  key={i}
                  className="mono"
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    textAlign: "center",
                    letterSpacing: "0.06em",
                    color: "var(--fg-muted)",
                  }}
                >
                  {d}
                </div>
              ))}
              {calendar.map((week, wi) => (
                <Fragment key={wi}>
                  <div
                    className="mono"
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                      color: "var(--fg-muted)",
                      alignSelf: "center",
                    }}
                  >
                    S{40 + wi}
                  </div>
                  {week.map((cell, di) => (
                    <div
                      key={di}
                      style={{
                        aspectRatio: "1 / 1",
                        border: "1px solid #000",
                        background: cell === 1 ? "#000" : "transparent",
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {cell === 2 && (
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: "#000",
                          }}
                        />
                      )}
                      {cell === 3 && (
                        <span
                          className="mono"
                          style={{ fontSize: 10, fontWeight: 800 }}
                        >
                          ×
                        </span>
                      )}
                    </div>
                  ))}
                </Fragment>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                gap: 14,
                marginTop: 12,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    background: "#000",
                    border: "1px solid #000",
                  }}
                />
                <span className="label-micro">FEITO</span>
              </span>
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    border: "1px solid #000",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      width: 4,
                      height: 4,
                      borderRadius: "50%",
                      background: "#000",
                    }}
                  />
                </span>
                <span className="label-micro">HOJE</span>
              </span>
              <span
                style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    border: "1px solid #000",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 8,
                    fontWeight: 800,
                  }}
                >
                  ×
                </span>
                <span className="label-micro">PULOU</span>
              </span>
            </div>
          </div>

          <div
            className="subhead-chips"
            style={{
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
              marginTop: 16,
            }}
          >
            {filters.map((f) => (
              <button
                key={f}
                className={"chip " + (filter === f ? "is-active" : "")}
                onClick={() => setFilter(f)}
              >
                {f === "TUDO" ? "TUDO" : `TREINO ${f}`}
              </button>
            ))}
          </div>

          {filtered.map((s, i) => (
            <div
              key={i}
              className="row-zebra"
              style={{
                display: "grid",
                gridTemplateColumns: "44px 1fr auto",
                gap: 12,
                padding: "14px 16px",
                borderBottom: "1px solid var(--border)",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  borderRight: "1px solid var(--border)",
                  paddingRight: 12,
                }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.date}
                </div>
                <div className="label-micro" style={{ marginTop: 2 }}>
                  {s.day}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {s.letter !== "—"
                    ? `TREINO ${s.letter} · ${s.name}`
                    : s.name}
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: 10,
                    color: "var(--fg-muted)",
                    marginTop: 3,
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.dur} · {s.vol} KG · RPE {s.rpe || "—"}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                {s.status === "OK" && <span className="badge">✓ FEITO</span>}
                {s.status === "EM ANDAMENTO" && (
                  <span className="badge is-solid">HOJE</span>
                )}
                {s.status === "SKIP" && (
                  <span className="badge" style={{ opacity: 0.55 }}>
                    SKIP
                  </span>
                )}
              </div>
            </div>
          ))}

          <div style={{ height: 24 }} />
        </div>
      </div>

      <BottomTabs />
    </div>
  );
}
