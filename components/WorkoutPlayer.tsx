"use client";

import { useEffect, useState } from "react";
import type { Exercise } from "@/lib/mock-data";
import { ConfirmModal } from "@/components/ConfirmModal";

type Mode = "active" | "rest";

export type WorkoutPlayerProps = {
  exercises: Exercise[];
  exerciseIdx: number;
  onExerciseChange: (idx: number) => void;
  currentSet: number; // 0-indexed
  currentRep: number;
  onRepChange: (rep: number) => void;
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  /** Called after the user confirms they want to give up the workout. */
  onGiveUp: () => void;
  /** Called when the user taps "FINAL" on the last exercise. */
  onFinishWorkout: () => void;
};

const REST_DEFAULT = 90;

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.max(0, sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function WorkoutPlayer({
  exercises,
  exerciseIdx,
  onExerciseChange,
  currentSet,
  currentRep,
  onRepChange,
  mode,
  onModeChange,
  onGiveUp,
  onFinishWorkout,
}: WorkoutPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmGiveUp, setConfirmGiveUp] = useState(false);
  const [totalSec, setTotalSec] = useState(102); // total session time, counts up
  const [restSec, setRestSec] = useState(REST_DEFAULT);

  // Total session time always ticks upward.
  useEffect(() => {
    const id = setInterval(() => setTotalSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Rest ticks down only during rest mode.
  useEffect(() => {
    if (mode !== "rest") return;
    const id = setInterval(
      () => setRestSec((s) => Math.max(0, s - 1)),
      1000
    );
    return () => clearInterval(id);
  }, [mode]);

  // Reset rest timer when leaving rest so the next rest period starts fresh.
  useEffect(() => {
    if (mode === "active") setRestSec(REST_DEFAULT);
  }, [mode]);

  // When the rest countdown hits 0, automatically end rest — the page handler
  // for onModeChange will advance to the next series.
  useEffect(() => {
    if (mode === "rest" && restSec === 0) {
      onModeChange("active");
    }
  }, [mode, restSec, onModeChange]);

  const ex = exercises[exerciseIdx];
  const totalEx = exercises.length;
  const hasPrev = exerciseIdx > 0;
  const hasNext = exerciseIdx < totalEx - 1;

  return (
    <>
      {expanded && (
        <button
          className="wp-overlay"
          onClick={() => setExpanded(false)}
          aria-label="Recolher controles do treino"
        />
      )}
      <div className="workout-player" data-expanded={expanded}>
        {expanded && (
          <div className="wp-expanded" id="wp-expanded-panel">
            {/* Big timers */}
            <div className="wp-timers">
              <div className={"wp-timer " + (mode === "rest" ? "is-active" : "")}>
                <div className="lbl">DESCANSO</div>
                <div className="val mono">
                  {fmt(restSec)}
                  <span className="of">/ {fmt(REST_DEFAULT)}</span>
                </div>
              </div>
              <div className={"wp-timer " + (mode === "active" ? "is-active" : "")}>
                <div className="lbl">TOTAL</div>
                <div className="val mono">{fmt(totalSec)}</div>
              </div>
            </div>

            {/* Title + set indicator */}
            <div className="wp-section">
              <div className="wp-section__label">EM EXECUÇÃO</div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  {ex.name}
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                  }}
                >
                  SÉRIE {String(currentSet + 1).padStart(2, "0")} /{" "}
                  {String(ex.targetSets).padStart(2, "0")}
                </div>
              </div>
            </div>

            {/* Give up */}
            <div className="wp-section">
              <button
                className="wp-give-up"
                onClick={() => setConfirmGiveUp(true)}
              >
                <span>DESISTIR DO TREINO</span>
                <span className="chev2">»</span>
              </button>
            </div>
          </div>
        )}

        {/* Drag handle — explicit expand/collapse affordance */}
        <button
          className="wp-handle"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          aria-controls="wp-expanded-panel"
        >
          <span className="wp-handle-line" />
          <span className="wp-handle-label">
            <span className="chev2">{expanded ? "⌄" : "⌃"}</span>
            {expanded ? "RECOLHER" : "EXPANDIR"}
            <span className="chev2">{expanded ? "⌄" : "⌃"}</span>
          </span>
        </button>

        {/* Collapsed always-visible bar: prev | DESCANSO | PLAY | TOTAL | next */}
        <div className="wp-bar">
          <button
            className="wp-nav-side"
            onClick={() => hasPrev && onExerciseChange(exerciseIdx - 1)}
            disabled={!hasPrev}
            aria-label="Exercício anterior"
          >
            <span className="chev2">«</span>
            <span className="wp-nav-side__lbl">ANTE</span>
          </button>

          <div
            className={
              "wp-timer-cell " + (mode === "active" ? "is-active" : "")
            }
          >
            <span className="wp-timer-cell__lbl">SÉRIE</span>
            <span className="wp-timer-cell__val mono">
              {String(currentSet + 1).padStart(2, "0")} /{" "}
              {String(ex.targetSets).padStart(2, "0")}
            </span>
          </div>

          <button
            className={"wp-play-center " + (mode === "rest" ? "is-rest" : "")}
            onClick={() => onModeChange(mode === "active" ? "rest" : "active")}
            aria-label={
              mode === "active" ? "Iniciar descanso" : "Voltar a executar"
            }
            title={
              mode === "active" ? "Iniciar descanso" : "Voltar ao exercício"
            }
          >
            <span className="wp-play-center__icon">
              {mode === "active" ? (
                <span className="ctrl-pause">
                  <span />
                  <span />
                </span>
              ) : (
                <span className="ctrl-play-tri" />
              )}
            </span>
            <span className="wp-play-center__lbl">
              {mode === "active" ? "DESCANSO" : "EXECUÇÃO"}
            </span>
          </button>

          <div
            className={"wp-timer-cell " + (mode === "rest" ? "is-active" : "")}
          >
            <span className="wp-timer-cell__lbl">DESCANSO</span>
            <span className="wp-timer-cell__val mono">{fmt(restSec)}</span>
          </div>

          {hasNext ? (
            <button
              className="wp-nav-side"
              onClick={() => onExerciseChange(exerciseIdx + 1)}
              aria-label="Próximo exercício"
            >
              <span className="chev2">»</span>
              <span className="wp-nav-side__lbl">PROX</span>
            </button>
          ) : (
            <button
              className="wp-nav-side is-finish"
              onClick={onFinishWorkout}
              aria-label="Finalizar treino"
              title="Finalizar treino"
            >
              <span className="chev2">»</span>
              <span className="wp-nav-side__lbl">FINAL</span>
            </button>
          )}
        </div>
      </div>

      <ConfirmModal
        open={confirmGiveUp}
        title={
          <>
            TEM CERTEZA
            <br />
            QUE QUER DESISTIR
            <br />
            NO MEIO DO TREINO?
          </>
        }
        description="O progresso da sessão atual não será salvo."
        confirmLabel="SIM, DESISTIR"
        cancelLabel="VOLTAR"
        destructive
        onConfirm={() => {
          setConfirmGiveUp(false);
          setExpanded(false);
          onGiveUp();
        }}
        onCancel={() => setConfirmGiveUp(false)}
      />
    </>
  );
}
