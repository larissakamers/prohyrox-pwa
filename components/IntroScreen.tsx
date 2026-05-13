"use client";

import { useEffect, useState } from "react";
import { MobileTopBar } from "@/components/MobileTopBar";
import { Stripes3Black } from "@/components/Stripes3Black";

export type IntroScreenProps = {
  letter: string;
  workoutName: string;
  exerciseCount: number;
  durationLabel: string;
  onStart: () => void;
};

const COUNTDOWN_FROM = 5;

export function IntroScreen({
  letter,
  workoutName,
  exerciseCount,
  durationLabel,
  onStart,
}: IntroScreenProps) {
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_FROM);

  useEffect(() => {
    if (secondsLeft <= 0) {
      const t = setTimeout(onStart, 200);
      return () => clearTimeout(t);
    }
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft, onStart]);

  return (
    <div className="forge intro-screen">
      <MobileTopBar title={`TREINO ${letter}`} />

      <div className="screen-body">
        <div className="screen-scroll">
          <div className="fb-header">
            <div className="label-micro" style={{ marginBottom: 10 }}>
              {exerciseCount} EXERCÍCIOS · {durationLabel}
            </div>
            <div className="ask">
              PRON
              <br />
              TO?
            </div>
            <div className="ex">{workoutName}</div>
          </div>

          <Stripes3Black style={{ margin: "8px 16px 0" }} />

          <div className="intro-countdown">
            <div className="label-micro">INICIANDO EM</div>
            <div className="intro-countdown__num mono" key={secondsLeft}>
              {String(secondsLeft).padStart(2, "0")}
            </div>
            <div className="label-meta" style={{ marginTop: 8 }}>
              SEGUNDOS
            </div>
          </div>
        </div>
      </div>

      <div className="cta-bar">
        <button className="btn-solid" onClick={onStart}>
          <span>INICIAR AGORA</span>
          <span className="chev2">»</span>
        </button>
      </div>
    </div>
  );
}
