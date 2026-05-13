"use client";

import { useRouter } from "next/navigation";
import { Stripes3Black } from "@/components/Stripes3Black";
import { COMPLETED_STATS, COMPLETED_EXERCISES } from "@/lib/mock-data";

export default function CompletedPage() {
  const router = useRouter();

  return (
    <div className="forge">
      <div className="screen-body">
        <div className="screen-scroll">
          <div className="completed-hero">
            <Stripes3Black style={{ marginBottom: 18 }} />
            <div className="label-micro" style={{ marginBottom: 12 }}>
              TREINO CONCLUÍDO · 04 NOV 2026
            </div>
            <div className="display-mono">
              CON
              <br />
              CLU
              <br />
              ÍDO
            </div>
            <div
              className="label-meta"
              style={{ color: "var(--fg-muted)", marginTop: 14 }}
            >
              TREINO A · SUPERIORES · MESO 03 / 08
            </div>
          </div>

          <div className="stat-grid">
            {COMPLETED_STATS.map((s) => (
              <div className="stat-cell" key={s.lbl}>
                <div className="lbl">{s.lbl}</div>
                <div>
                  <span className="val">{s.val}</span>
                  <span className="unit">{s.unit}</span>
                </div>
                {s.badge && (
                  <span
                    className="badge is-solid"
                    style={{ position: "absolute", top: 14, right: 14 }}
                  >
                    +2 PR
                  </span>
                )}
              </div>
            ))}
          </div>

          <div style={{ padding: "20px 16px 10px" }}>
            <div className="label-meta" style={{ color: "var(--fg-muted)" }}>
              RESUMO POR EXERCÍCIO
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 110px 64px",
              gap: 12,
              padding: "8px 16px",
              borderTop: "1px solid #000",
              borderBottom: "1px solid var(--border)",
              alignItems: "center",
            }}
          >
            <span className="label-micro">EXERCÍCIO</span>
            <span className="label-micro" style={{ textAlign: "left" }}>
              SÉR × REPS · KG
            </span>
            <span className="label-micro" style={{ textAlign: "right" }}>
              Δ KG
            </span>
          </div>
          <div>
            {COMPLETED_EXERCISES.map((e) => {
              const dir = e.delta.startsWith("▲")
                ? "up"
                : e.delta.startsWith("▼")
                ? "down"
                : "eq";
              return (
                <div
                  key={e.nm}
                  className="exsum-row row-zebra"
                  style={{ gridTemplateColumns: "1fr 110px 64px" }}
                >
                  <span className="nm">{e.nm}</span>
                  <span className="vals">{e.vals}</span>
                  <span
                    className="delta"
                    style={{
                      textAlign: "right",
                      display: "inline-flex",
                      gap: 4,
                      justifyContent: "flex-end",
                      alignItems: "center",
                      color: dir === "down" ? "var(--c-danger)" : "var(--fg)",
                    }}
                  >
                    <span style={{ fontWeight: 900, fontSize: 11 }}>
                      {dir === "up" ? "▲" : dir === "down" ? "▼" : "="}
                    </span>
                    <span>{e.delta.replace(/^[▲▼=]\s*/, "")}</span>
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ height: 16 }} />
        </div>
      </div>

      <div className="cta-bar two">
        <button
          className="btn-outline"
          onClick={() => router.push("/historico")}
        >
          <span style={{ width: "100%", textAlign: "center" }}>HISTÓRICO</span>
        </button>
        <button className="btn-solid" onClick={() => router.push("/")}>
          <span>VOLTAR</span>
          <span className="chev2">»</span>
        </button>
      </div>
    </div>
  );
}
