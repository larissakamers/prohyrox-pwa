"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MobileTopBar } from "@/components/MobileTopBar";
import { BottomTabs } from "@/components/BottomTabs";
import { Stripes3Black } from "@/components/Stripes3Black";
import { RECORDS } from "@/lib/mock-data";

export default function PRsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("TUDO");

  const cats = ["TUDO", "FORÇA", "CARDIO", "HYROX"];
  const filtered =
    filter === "TUDO" ? RECORDS : RECORDS.filter((r) => r.cat === filter);

  const trend = [42, 46, 48, 44, 50, 54, 52, 56, 58, 55, 60, 64];

  return (
    <div className="forge">
      <MobileTopBar
        left={<span className="back-chev" onClick={() => router.back()}>«</span>}
        title="PR'S"
        right={
          <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.18em" }}>
            + NOVO
          </span>
        }
      />

      <div className="screen-body">
        <div className="screen-scroll">
          <div className="monu" style={{ paddingBottom: 14 }}>
            <div className="label-micro kicker">RECORDES PESSOAIS</div>
            <div className="display display-text" style={{ fontSize: 64 }}>
              09
              <br />
              PR&apos;S
            </div>
            <div className="sub">
              06 ATIVOS · ÚLT. 03 NOV · DELTA +08 EM 12 SEM.
            </div>
          </div>

          <Stripes3Black style={{ margin: "0 16px 16px" }} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div
              style={{
                padding: "12px 14px",
                borderRight: "1px solid var(--border)",
              }}
            >
              <div className="label-micro">FORÇA</div>
              <div
                className="mono"
                style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}
              >
                05
              </div>
            </div>
            <div
              style={{
                padding: "12px 14px",
                borderRight: "1px solid var(--border)",
              }}
            >
              <div className="label-micro">CARDIO</div>
              <div
                className="mono"
                style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}
              >
                02
              </div>
            </div>
            <div style={{ padding: "12px 14px" }}>
              <div className="label-micro">HYROX</div>
              <div
                className="mono"
                style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}
              >
                02
              </div>
            </div>
          </div>

          <div style={{ padding: "18px 16px 12px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 12,
              }}
            >
              <span className="label-meta" style={{ color: "var(--fg-muted)" }}>
                EVOLUÇÃO · 12 SEMANAS
              </span>
              <span
                className="mono"
                style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.04em" }}
              >
                +22%
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 3,
                height: 72,
                borderBottom: "1px solid #000",
                paddingBottom: 1,
              }}
            >
              {trend.map((h, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${h}%`,
                    background: i === 11 ? "#000" : "#A3A3A3",
                  }}
                />
              ))}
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
                S01
              </span>
              <span
                className="mono"
                style={{
                  fontSize: 9,
                  color: "var(--fg-muted)",
                  letterSpacing: "0.05em",
                }}
              >
                S06
              </span>
              <span
                className="mono"
                style={{
                  fontSize: 9,
                  color: "var(--fg-muted)",
                  letterSpacing: "0.05em",
                }}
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
            }}
          >
            {cats.map((c) => (
              <button
                key={c}
                className={"chip " + (filter === c ? "is-active" : "")}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.map((r) => (
            <div
              key={r.lift}
              className="row-zebra"
              style={{
                padding: "14px 16px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {r.lift}
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: 10,
                    color: "var(--fg-muted)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {r.date}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 6,
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      fontSize: 24,
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {r.val}
                  </span>
                  <span className="label-micro">{r.unit}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 8,
                  }}
                >
                  <span
                    className="mono"
                    style={{ fontSize: 10, color: "var(--fg-muted)" }}
                  >
                    ANT {r.prev}
                  </span>
                  <span
                    style={{
                      display: "inline-block",
                      border: "1px solid #000",
                      padding: "2px 6px",
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: "0.05em",
                    }}
                    className="mono"
                  >
                    ▲ {r.delta}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <div style={{ height: 24 }} />
        </div>
      </div>

      <BottomTabs active="perfil" />
    </div>
  );
}
