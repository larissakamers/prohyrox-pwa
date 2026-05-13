"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MobileTopBar } from "@/components/MobileTopBar";
import { BottomTabs } from "@/components/BottomTabs";
import { Stripes3Black } from "@/components/Stripes3Black";
import { Hamburger } from "@/components/Hamburger";
import { Bell } from "@/components/Bell";
import { ProhyroxWordmark } from "@/components/ProhyroxWordmark";
import { WORKOUTS, PROGRAM } from "@/lib/mock-data";

export default function HomePage() {
  const router = useRouter();
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="forge">
      <MobileTopBar
        left={<Hamburger />}
        title={<ProhyroxWordmark size="topbar" />}
        right={
          <button
            onClick={() => router.push("/notificacoes")}
            aria-label="Notificações"
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
              display: "inline-flex",
              alignItems: "center",
              cursor: "pointer",
              color: "#000",
              fontFamily: "inherit",
            }}
          >
            <Bell size={20} />
          </button>
        }
      />

      <div className="screen-body">
        <div className="screen-scroll">
          {/* Monumental header */}
          <div className="monu">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div className="label-micro kicker" style={{ margin: 0 }}>
                PROTOCOLO ATIVO
              </div>
              <button
                onClick={() => router.push("/historico")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  border: "1px solid #000",
                  background: "transparent",
                  padding: "6px 10px",
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontFamily: "inherit",
                  cursor: "pointer",
                }}
              >
                HISTÓRICO
                <span className="chev2" style={{ fontSize: 12 }}>
                  »
                </span>
              </button>
            </div>
            <div className="display display-text">
              {PROGRAM.name}
              <br />/ {PROGRAM.edition}
            </div>
            <div className="sub">
              SEMANA {String(PROGRAM.weekCurrent).padStart(2, "0")} DE{" "}
              {String(PROGRAM.weekTotal).padStart(2, "0")} · MESO {PROGRAM.meso}
            </div>
          </div>

          <Stripes3Black style={{ margin: "0 16px 16px" }} />

          {/* Protocol progress + workout counter */}
          <div style={{ padding: "0 16px 18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 10,
              }}
            >
              <div className="label-meta" style={{ flex: "0 0 auto" }}>
                PROGRESSO DO PROTOCOLO
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                }}
              >
                {String(PROGRAM.workoutsDone).padStart(2, "0")} /{" "}
                {PROGRAM.workoutsTotal} TREINOS
              </div>
            </div>
            <div
              style={{ display: "flex", alignItems: "center", gap: 12 }}
            >
              <div
                className="bar-aderencia-track"
                style={{ flex: "1 1 auto" }}
              >
                <div
                  className="bar-aderencia-fill"
                  style={{ width: `${PROGRAM.progressPct}%` }}
                />
              </div>
              <div
                className="mono"
                style={{ fontSize: 11, fontWeight: 700 }}
              >
                {PROGRAM.progressPct}%
              </div>
            </div>
          </div>

          {/* Workouts list */}
          <div className="list" style={{ borderTop: "1px solid #000" }}>
            {WORKOUTS.map((w, i) => (
              <div
                key={w.letter}
                className={
                  "row-train row-zebra " + (hover === i ? "is-hover-light" : "")
                }
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onClick={() => router.push(`/treino/${w.letter}`)}
              >
                <div className="letter">{w.letter}</div>
                <div>
                  <div className="name">
                    TREINO {w.letter} · {w.name}
                  </div>
                  <div className="meta">
                    {w.count} EX · {w.dur}
                  </div>
                </div>
                <div>
                  {w.status === "HOJE" && (
                    <span className="badge is-solid">HOJE</span>
                  )}
                  {w.status === "CONCLUÍDO" && (
                    <span className="badge">✓ FEITO</span>
                  )}
                </div>
                <div className="chev-r">»</div>
              </div>
            ))}
          </div>

          <div style={{ height: 24 }} />
        </div>
      </div>

      <BottomTabs active="treino" />
    </div>
  );
}
