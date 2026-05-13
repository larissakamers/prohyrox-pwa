"use client";

import { useEffect, useRef, useState } from "react";

export type OutroScreenProps = {
  completedExercises: number;
  totalExercises: number;
  workoutName: string;
  onDone: () => void;
};

const ANIMATION_DURATION = 2200;
const HOLD_DURATION = 1600;

/** Ease-out cubic — slow finish, deliberate landing. */
function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function OutroScreen({
  completedExercises,
  totalExercises,
  workoutName,
  onDone,
}: OutroScreenProps) {
  const targetPct = Math.round((completedExercises / totalExercises) * 100);
  const [progress, setProgress] = useState(0); // 0..1
  const [finished, setFinished] = useState(false);
  const rafRef = useRef<number | null>(null);

  // Drive the pie + counter via one requestAnimationFrame loop.
  useEffect(() => {
    let start: number | null = null;

    const step = (t: number) => {
      if (start === null) start = t;
      const elapsed = t - start;
      const p = Math.min(elapsed / ANIMATION_DURATION, 1);
      setProgress(easeOutCubic(p));
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setFinished(true);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Hold for a moment after the pie lands, then exit.
  useEffect(() => {
    if (!finished) return;
    const id = setTimeout(onDone, HOLD_DURATION);
    return () => clearTimeout(id);
  }, [finished, onDone]);

  const displayPct = Math.round(targetPct * progress);
  const R = 88;
  const STROKE = 14;
  const C = 2 * Math.PI * R;
  const dashOffset = C * (1 - (progress * targetPct) / 100);

  return (
    <div className="forge outro-screen" data-finished={finished}>
      <div className="outro-screen__inner">
        <div className="outro-screen__top">
          <div
            className="stripes-h stripes-3-white"
            style={{ width: 40, margin: "0 auto" }}
          >
            <span />
            <span />
            <span />
          </div>
          <div className="outro-screen__kicker">TREINO EXECUTADO</div>
        </div>

        <div className="outro-screen__pie-wrap">
          <svg
            viewBox="0 0 200 200"
            width="280"
            height="280"
            className="outro-screen__pie"
          >
            {/* Track */}
            <circle
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke="#1F1F1F"
              strokeWidth={STROKE}
            />
            {/* Progress arc */}
            <circle
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke="#fff"
              strokeWidth={STROKE}
              strokeLinecap="butt"
              strokeDasharray={C}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 100 100)"
            />
            {/* Tick marks at quarters */}
            {[0, 25, 50, 75].map((q) => {
              const ang = (q / 100) * Math.PI * 2 - Math.PI / 2;
              const x1 = 100 + Math.cos(ang) * (R - STROKE / 2 - 2);
              const y1 = 100 + Math.sin(ang) * (R - STROKE / 2 - 2);
              const x2 = 100 + Math.cos(ang) * (R + STROKE / 2 + 2);
              const y2 = 100 + Math.sin(ang) * (R + STROKE / 2 + 2);
              return (
                <line
                  key={q}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#fff"
                  strokeWidth="1"
                  opacity="0.4"
                />
              );
            })}
          </svg>
          <div className="outro-screen__pct">
            <span className="outro-screen__num mono">{displayPct}</span>
            <span className="outro-screen__unit mono">%</span>
          </div>
        </div>

        <div className="outro-screen__title-wrap">
          <div className="outro-screen__title display">
            {workoutName}
            <br />
            COMPLETO
          </div>
          <div className="outro-screen__sub mono">
            {String(completedExercises).padStart(2, "0")} /{" "}
            {String(totalExercises).padStart(2, "0")} EXERCÍCIOS
          </div>
        </div>
      </div>
    </div>
  );
}
