"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MobileTopBar } from "@/components/MobileTopBar";
import { BottomTabs } from "@/components/BottomTabs";
import { Stripes3Black } from "@/components/Stripes3Black";
import {
  MEASURES,
  SEGMENTS,
  MEASURE_HISTORY,
  MEASURE_FILES,
} from "@/lib/mock-data";

export default function MedidasPage() {
  const router = useRouter();
  const [metric, setMetric] = useState("PESO");

  const active = MEASURES.find((m) => m.lbl === metric) || MEASURES[0];
  const max = Math.max(...active.series);
  const min = Math.min(...active.series);
  const range = max - min || 1;

  return (
    <div className="forge">
      <MobileTopBar
        left={<span className="back-chev" onClick={() => router.back()}>«</span>}
        title="MEDIDAS"
        right={
          <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.18em" }}>
            + AFERIR
          </span>
        }
      />

      <div className="screen-body">
        <div className="screen-scroll">
          <div className="monu" style={{ paddingBottom: 14 }}>
            <div className="label-micro kicker">AFERIÇÃO · 03 NOV 2026</div>
            <div className="display display-text" style={{ fontSize: 64 }}>
              82.4
              <br />
              KG
            </div>
            <div className="sub">▼ -3.0 KG EM 10 SEMANAS · BF -1.6%</div>
          </div>

          <Stripes3Black style={{ margin: "0 16px 16px" }} />

          <div className="stat-grid">
            {MEASURES.map((m) => (
              <div className="stat-cell" key={m.lbl}>
                <div className="lbl">{m.lbl}</div>
                <div>
                  <span className="val" style={{ fontSize: 24 }}>
                    {m.val}
                  </span>
                  <span className="unit">{m.unit}</span>
                </div>
                {m.delta && (
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      marginTop: 6,
                      color: m.delta.startsWith("▲")
                        ? "var(--fg)"
                        : "var(--fg-muted)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {m.delta} VS 06 OUT
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ padding: "20px 16px 8px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 12,
              }}
            >
              <span className="label-meta" style={{ color: "var(--fg-muted)" }}>
                EVOLUÇÃO 12 SEM. · {metric}
              </span>
              <span
                className="mono"
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                }}
              >
                MAX {max} · MIN {min}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 3,
                height: 90,
                borderBottom: "1px solid #000",
                paddingBottom: 1,
                position: "relative",
              }}
            >
              {active.series.map((v, i) => {
                const h = ((v - min) / range) * 88 + 6;
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${h}px`,
                      background:
                        i === active.series.length - 1 ? "#000" : "#A3A3A3",
                      position: "relative",
                    }}
                  >
                    {i === active.series.length - 1 && (
                      <span
                        className="mono"
                        style={{
                          position: "absolute",
                          top: -16,
                          right: 0,
                          fontSize: 9,
                          fontWeight: 700,
                        }}
                      >
                        {v}
                      </span>
                    )}
                  </div>
                );
              })}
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
                style={{ fontSize: 9, color: "var(--fg-muted)" }}
              >
                S01
              </span>
              <span
                className="mono"
                style={{ fontSize: 9, color: "var(--fg-muted)" }}
              >
                S06
              </span>
              <span
                className="mono"
                style={{ fontSize: 9, color: "var(--fg-muted)" }}
              >
                S12
              </span>
            </div>
          </div>

          <div
            className="subhead-chips"
            style={{
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
              marginTop: 12,
            }}
          >
            {MEASURES.slice(0, 4).map((m) => (
              <button
                key={m.lbl}
                className={"chip " + (metric === m.lbl ? "is-active" : "")}
                onClick={() => setMetric(m.lbl)}
              >
                {m.lbl}
              </button>
            ))}
          </div>

          <div style={{ padding: "20px 16px 8px" }}>
            <div className="label-meta" style={{ color: "var(--fg-muted)" }}>
              PERIMETRIA · SEGMENTAR
            </div>
          </div>
          {SEGMENTS.map((s) => (
            <div
              key={s.lbl}
              className="row-zebra"
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr auto",
                gap: 12,
                padding: "12px 16px",
                borderBottom: "1px solid var(--border)",
                alignItems: "baseline",
              }}
            >
              <span className="label-meta" style={{ color: "var(--fg-muted)" }}>
                {s.lbl}
              </span>
              <span
                className="mono"
                style={{
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: "0.02em",
                }}
              >
                {s.val}{" "}
                <span style={{ fontSize: 10, color: "var(--fg-muted)" }}>
                  {s.unit}
                </span>
              </span>
              <span
                className="mono"
                style={{
                  fontSize: 9,
                  color: "var(--fg-muted)",
                  letterSpacing: "0.04em",
                }}
              >
                {s.note}
              </span>
            </div>
          ))}

          <div style={{ padding: "20px 16px 8px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <div className="label-meta" style={{ color: "var(--fg-muted)" }}>
                ARQUIVOS · ANEXOS
              </div>
              <span
                className="mono"
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "var(--fg-muted)",
                }}
              >
                04 / 20
              </span>
            </div>
          </div>

          <div style={{ padding: "0 16px 14px" }}>
            <div
              style={{
                border: "1.5px dashed #000",
                padding: "18px 14px",
                textAlign: "center",
                background: "var(--c-offwhite)",
                cursor: "pointer",
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                }}
              >
                +
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  marginTop: 4,
                }}
              >
                ENVIAR ARQUIVO
              </div>
              <div
                className="label-micro"
                style={{ marginTop: 6, color: "var(--fg-muted)" }}
              >
                BIOIMPEDÂNCIA · FOTOS DE EVOLUÇÃO · EXAMES
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 9,
                  color: "var(--fg-muted)",
                  marginTop: 8,
                  letterSpacing: "0.06em",
                }}
              >
                PDF · JPG · PNG · HEIC · ATÉ 20 MB
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "0 16px 16px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
            }}
          >
            <button
              style={{
                border: "1px solid #000",
                background: "#fff",
                padding: "10px 12px",
                fontFamily: "inherit",
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.16em",
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>BIOIMPEDÂNCIA</span>
              <span className="chev2" style={{ fontSize: 14 }}>
                »
              </span>
            </button>
            <button
              style={{
                border: "1px solid #000",
                background: "#fff",
                padding: "10px 12px",
                fontFamily: "inherit",
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.16em",
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>FOTO EVOLUÇÃO</span>
              <span className="chev2" style={{ fontSize: 14 }}>
                »
              </span>
            </button>
          </div>

          <div style={{ borderTop: "1px solid #000" }}>
            {MEASURE_FILES.map((f, i) => (
              <div
                key={i}
                className="row-zebra"
                style={{
                  display: "grid",
                  gridTemplateColumns: "44px 1fr auto auto",
                  gap: 10,
                  padding: "12px 16px",
                  borderBottom: "1px solid var(--border)",
                  alignItems: "center",
                }}
              >
                <span
                  className="mono"
                  style={{
                    border: "1px solid #000",
                    padding: "3px 0",
                    textAlign: "center",
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                  }}
                >
                  {f.type}
                </span>
                <div>
                  <div
                    className="mono"
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {f.name}
                  </div>
                  <div className="label-micro" style={{ marginTop: 2 }}>
                    {f.date} · {f.size}
                  </div>
                </div>
                <span className="chev2" style={{ fontSize: 14 }}>
                  »
                </span>
              </div>
            ))}
          </div>

          <div style={{ padding: "20px 16px 8px" }}>
            <div className="label-meta" style={{ color: "var(--fg-muted)" }}>
              HISTÓRICO · AFERIÇÕES
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto auto",
              padding: "8px 16px",
              borderBottom: "1px solid #000",
            }}
          >
            <span className="label-micro">DATA</span>
            <span
              className="label-micro"
              style={{ textAlign: "right", paddingRight: 18 }}
            >
              PESO
            </span>
            <span className="label-micro" style={{ textAlign: "right" }}>
              BF
            </span>
          </div>
          {MEASURE_HISTORY.map((h, i) => (
            <div
              key={i}
              className="row-zebra"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto auto",
                padding: "12px 16px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}
              >
                {h.date}
              </span>
              <span
                className="mono"
                style={{ fontSize: 12, fontWeight: 700, paddingRight: 18 }}
              >
                {h.peso} KG
              </span>
              <span
                className="mono"
                style={{ fontSize: 12, fontWeight: 700 }}
              >
                {h.bf}%
              </span>
            </div>
          ))}

          <div style={{ height: 24 }} />
        </div>
      </div>

      <BottomTabs active="perfil" />
    </div>
  );
}
