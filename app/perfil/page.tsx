"use client";

import { useRouter } from "next/navigation";
import { MobileTopBar } from "@/components/MobileTopBar";
import { BottomTabs } from "@/components/BottomTabs";
import { Stripes3Black } from "@/components/Stripes3Black";
import { ANAMNESE, CONDITIONS } from "@/lib/mock-data";

export default function ProfilePage() {
  const router = useRouter();

  return (
    <div className="forge">
      <MobileTopBar
        left={<span className="back-chev" onClick={() => router.back()}>«</span>}
        title="PERFIL"
        right={
          <span
            style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.18em" }}
          >
            EDITAR
          </span>
        }
      />

      <div className="screen-body">
        <div className="screen-scroll">
          <div
            style={{ padding: "20px 16px 12px", display: "flex", gap: 14 }}
          >
            <span
              className="ph-avatar"
              style={{
                width: 72,
                height: 72,
                fontSize: 18,
                flex: "0 0 72px",
              }}
            >
              RA
            </span>
            <div style={{ flex: "1 1 auto", minWidth: 0 }}>
              <div className="label-micro" style={{ marginBottom: 6 }}>
                ATLETA · ID 04812
              </div>
              <div className="display" style={{ fontSize: 32, lineHeight: 0.92 }}>
                RAFAEL
                <br />
                ALMEIDA
              </div>
              <div
                className="label-meta"
                style={{ color: "var(--fg-muted)", marginTop: 8 }}
              >
                <span className="mono" style={{ letterSpacing: "0.04em" }}>
                  35 A
                </span>{" "}
                · M ·
                <span className="mono" style={{ letterSpacing: "0.04em" }}>
                  {" "}
                  178 / 82.4
                </span>
              </div>
            </div>
          </div>

          <Stripes3Black style={{ margin: "0 16px 14px" }} />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              borderTop: "1px solid #000",
              borderBottom: "1px solid #000",
            }}
          >
            <button
              onClick={() => router.push("/perfil/prs")}
              style={{
                appearance: "none",
                background: "#fff",
                border: "none",
                borderRight: "1px solid #000",
                padding: "16px 14px",
                textAlign: "left",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              <div className="label-micro" style={{ marginBottom: 8 }}>
                RECORDES
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                  }}
                >
                  PR&apos;S
                </span>
                <span className="chev2" style={{ fontSize: 16 }}>
                  »
                </span>
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--fg-muted)",
                  marginTop: 6,
                  letterSpacing: "0.04em",
                }}
              >
                06 ATIVOS · ÚLT. 03 NOV
              </div>
            </button>
            <button
              onClick={() => router.push("/perfil/medidas")}
              style={{
                appearance: "none",
                background: "#fff",
                border: "none",
                padding: "16px 14px",
                textAlign: "left",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              <div className="label-micro" style={{ marginBottom: 8 }}>
                AFERIÇÃO
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                  }}
                >
                  MEDIDAS
                </span>
                <span className="chev2" style={{ fontSize: 16 }}>
                  »
                </span>
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--fg-muted)",
                  marginTop: 6,
                  letterSpacing: "0.04em",
                }}
              >
                82.4 KG · 16.8%
              </div>
            </button>
          </div>

          <div style={{ padding: "20px 16px 8px" }}>
            <div className="label-meta" style={{ color: "var(--fg-muted)" }}>
              ANAMNESE · DADOS BASE
            </div>
          </div>
          {ANAMNESE.map((r) => (
            <div
              key={r.k}
              className="row-zebra"
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: 12,
                padding: "12px 16px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div
                className="label-meta"
                style={{ color: "var(--fg-muted)", paddingTop: 2 }}
              >
                {r.k}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {r.v}
                </div>
                {r.sub && (
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      color: "var(--fg-muted)",
                      marginTop: 3,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {r.sub}
                  </div>
                )}
              </div>
            </div>
          ))}

          <div style={{ padding: "20px 16px 8px" }}>
            <div className="label-meta" style={{ color: "var(--fg-muted)" }}>
              CONDIÇÕES & RESTRIÇÕES
            </div>
          </div>
          {CONDITIONS.map((r) => (
            <div
              key={r.k}
              className="row-zebra"
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: 12,
                padding: "12px 16px",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div
                className="label-meta"
                style={{ color: "var(--fg-muted)", paddingTop: 2 }}
              >
                {r.k}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {r.v}
                </div>
                {r.sub && (
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      color: "var(--fg-muted)",
                      marginTop: 3,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {r.sub}
                  </div>
                )}
              </div>
            </div>
          ))}

          <div
            style={{
              padding: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #000",
            }}
          >
            <div>
              <div className="label-micro">ÚLTIMA REVISÃO</div>
              <div
                className="mono"
                style={{
                  fontWeight: 700,
                  fontSize: 12,
                  marginTop: 4,
                  letterSpacing: "0.04em",
                }}
              >
                04 / OUT / 2026
              </div>
            </div>
            <button className="patch-outline">REVER »</button>
          </div>

          <div style={{ height: 20 }} />
        </div>
      </div>

      <BottomTabs active="perfil" />
    </div>
  );
}
