"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import { MobileTopBar } from "@/components/MobileTopBar";
import { Stripes3Black } from "@/components/Stripes3Black";
import { WorkoutPlayer } from "@/components/WorkoutPlayer";
import { IntroScreen } from "@/components/IntroScreen";
import { OutroScreen } from "@/components/OutroScreen";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import {
  WORKOUT_EXERCISES,
  getWorkoutByLetter,
  defaultSetsForExercise,
  type SetRow,
} from "@/lib/mock-data";

type Phase = "intro" | "exercise" | "feedback" | "outro";

export default function ExercisePage() {
  const router = useRouter();
  const params = useParams<{ letter: string }>();
  const rawLetter = (params.letter ?? "A").toUpperCase();
  const letter = WORKOUT_EXERCISES[rawLetter] ? rawLetter : "A";

  const workout = useMemo(() => getWorkoutByLetter(letter), [letter]);
  const exercises = WORKOUT_EXERCISES[letter];

  const [phase, setPhase] = useState<Phase>("intro");
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const currentExercise = exercises[exerciseIdx];

  const [currentSet, setCurrentSet] = useState(0);
  const [currentRep, setCurrentRep] = useState(0);
  const [mode, setMode] = useState<"active" | "rest">("active");
  const [editing, setEditing] = useState<{
    row: number | null;
    field: "kg" | "reps" | null;
  }>({ row: null, field: null });
  const [sets, setSets] = useState<SetRow[]>(() =>
    defaultSetsForExercise(exercises[0])
  );

  // When the user navigates to a different exercise, reset all per-exercise state.
  useEffect(() => {
    setSets(defaultSetsForExercise(currentExercise));
    setCurrentSet(0);
    setCurrentRep(0);
    setEditing({ row: null, field: null });
    setMode("active");
  }, [currentExercise.id]);

  function adjust(row: number, field: "kg" | "reps", delta: number) {
    setSets((prev) =>
      prev.map((s, i) => {
        if (i !== row) return s;
        if (field === "kg") return { ...s, kg: Math.max(0, +(s.kg + delta).toFixed(1)) };
        if (field === "reps") return { ...s, reps: Math.max(0, s.reps + delta) };
        return s;
      })
    );
  }

  function giveUp() {
    router.push("/");
  }

  // Mode change handler: every transition rest → active means the current
  // series is finished. Advance to the next set; if it was the last set,
  // show the feedback screen for this exercise.
  function handleModeChange(newMode: "active" | "rest") {
    if (mode === "rest" && newMode === "active") {
      const nextSet = currentSet + 1;
      if (nextSet >= currentExercise.targetSets) {
        setPhase("feedback");
        return;
      }
      setCurrentSet(nextSet);
      setCurrentRep(0);
    }
    setMode(newMode);
  }

  // After saving feedback for an exercise: advance to the next exercise,
  // or if this was the last one, show the outro animation.
  function handleFeedbackSave() {
    const nextIdx = exerciseIdx + 1;
    if (nextIdx < exercises.length) {
      setExerciseIdx(nextIdx); // useEffect on currentExercise.id resets sets/set/rep/mode
      setPhase("exercise");
    } else {
      setPhase("outro");
    }
  }

  const upnext = exercises.slice(exerciseIdx + 1, exerciseIdx + 2);

  // ---- Phase routing ------------------------------------------------
  if (phase === "intro") {
    return (
      <IntroScreen
        letter={letter}
        workoutName={workout?.name ?? ""}
        exerciseCount={exercises.length}
        durationLabel={workout?.dur ?? ""}
        onStart={() => setPhase("exercise")}
      />
    );
  }

  if (phase === "feedback") {
    return (
      <FeedbackPanel
        contextLine={`${exerciseIdx + 1} DE ${exercises.length} · ${currentExercise.name}`}
        detailLine={`${currentExercise.targetSets} × ${currentExercise.targetReps} EXECUTADAS`}
        onSave={handleFeedbackSave}
      />
    );
  }

  if (phase === "outro") {
    return (
      <OutroScreen
        completedExercises={exercises.length}
        totalExercises={exercises.length}
        workoutName={workout?.name ?? "TREINO"}
        onDone={() => router.push("/treino/concluido")}
      />
    );
  }

  // phase === "exercise"
  return (
    <div className="forge">
      <MobileTopBar
        left={
          <span className="back-chev" onClick={() => router.back()}>
            «
          </span>
        }
        title={`TREINO ${letter} · ${workout?.name ?? ""}`}
        right={<span className="kebab">···</span>}
      />

      <div className="screen-body">
        {/* TOP — Exercise summary (preview of upcoming steps; no nav buttons) */}
        <div className="exercise-summary">
          <div className="exercise-summary__head">
            <div>
              <div className="label-micro" style={{ color: "#A3A3A3" }}>
                EM EXECUÇÃO
              </div>
              <div className="exercise-summary__title">
                {currentExercise.name}
              </div>
            </div>
            <div className="exercise-summary__count">
              <span
                className="mono"
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                }}
              >
                {String(exerciseIdx + 1).padStart(2, "0")}
              </span>
              <span
                className="mono"
                style={{ fontSize: 11, color: "#A3A3A3", letterSpacing: "0.06em" }}
              >
                / {String(exercises.length).padStart(2, "0")} EX.
              </span>
            </div>
          </div>

          <div className="exercise-summary__ticks">
            {exercises.map((_, i) => (
              <span
                key={i}
                className={
                  "tick " +
                  (i < exerciseIdx
                    ? "is-done "
                    : i === exerciseIdx
                    ? "is-current "
                    : "")
                }
              />
            ))}
          </div>

          {upnext.length > 0 && (
            <div className="exercise-summary__next">
              <div
                className="label-micro"
                style={{ color: "#A3A3A3", marginBottom: 4 }}
              >
                PRÓXIMOS PASSOS
              </div>
              {upnext.map((e) => (
                <div key={e.id} className="exercise-summary__next-row">
                  <span className="nm">{e.name}</span>
                  <span className="mt">
                    {e.targetSets} × {e.targetReps}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="screen-scroll">
          {/* Exercise title */}
          <div style={{ padding: "16px 16px 8px" }}>
            <div className="display" style={{ fontSize: 52, lineHeight: 0.9 }}>
              {currentExercise.name.split(" ").map((w, i, arr) => (
                <span key={i}>
                  {w}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
            </div>
            <div
              className="label-meta"
              style={{ marginTop: 10, color: "var(--fg-muted)" }}
            >
              {currentExercise.group}
            </div>
          </div>

          <Stripes3Black style={{ margin: "8px 16px 0" }} />

          {/* Media — GIF demo if available, otherwise placeholder */}
          {currentExercise.gifUrl ? (
            <div className="media-block media-block--gif">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={currentExercise.id}
                src={currentExercise.gifUrl}
                alt={currentExercise.name}
                className="media-block__img"
              />
            </div>
          ) : (
            <div className="media-block ph-media">
              <div className="ph-text">VÍDEO · EXECUÇÃO 16:9</div>
            </div>
          )}

          {/* Protocolo (only if defined for this exercise) */}
          {currentExercise.protocolo && (
            <div style={{ padding: "0 16px 14px" }}>
              <div
                className="label-meta"
                style={{ color: "var(--fg-muted)", marginBottom: 8 }}
              >
                PROTOCOLO
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.5 }}>
                {currentExercise.protocolo}
              </div>
            </div>
          )}

          {/* Sets table — kept (without rest timer block below it) */}
          <table className="sets-table">
            <thead>
              <tr>
                <th style={{ width: 48 }}>SÉRIE</th>
                <th>CARGA</th>
                <th>REPS</th>
                <th style={{ textAlign: "right" }}>ANTERIOR</th>
              </tr>
            </thead>
            <tbody>
              {sets.map((s, i) => {
                const done = i < currentSet;
                const sel = i === currentSet;
                return (
                  <ExerciseRow
                    key={s.n}
                    i={i}
                    s={s}
                    done={done}
                    sel={sel}
                    editing={editing}
                    setEditing={setEditing}
                    adjust={adjust}
                  />
                );
              })}
            </tbody>
          </table>

          <div style={{ height: 20 }} />
        </div>
      </div>

      <WorkoutPlayer
        exercises={exercises}
        exerciseIdx={exerciseIdx}
        onExerciseChange={setExerciseIdx}
        currentSet={currentSet}
        currentRep={currentRep}
        onRepChange={setCurrentRep}
        mode={mode}
        onModeChange={handleModeChange}
        onGiveUp={giveUp}
        onFinishWorkout={() => setPhase("outro")}
      />
    </div>
  );
}

function ExerciseRow({
  i,
  s,
  done,
  sel,
  editing,
  setEditing,
  adjust,
}: {
  i: number;
  s: SetRow;
  done: boolean;
  sel: boolean;
  editing: { row: number | null; field: "kg" | "reps" | null };
  setEditing: (v: { row: number | null; field: "kg" | "reps" | null }) => void;
  adjust: (row: number, field: "kg" | "reps", delta: number) => void;
}) {
  return (
    <>
      <tr className={(sel ? "is-selected " : "") + (done ? "is-done " : "")}>
        <td>
          {done && <span className="check-mark">✓</span>}
          {sel && <span className="play-mark">▶</span>}
          <span style={{ marginLeft: done || sel ? 6 : 0 }}>
            {String(s.n).padStart(2, "0")}
          </span>
        </td>
        <td>
          <button
            onClick={() =>
              setEditing(
                editing.row === i && editing.field === "kg"
                  ? { row: null, field: null }
                  : { row: i, field: "kg" }
              )
            }
            className="editable-cell"
            aria-label="Ajustar carga"
          >
            <span>{s.kg.toFixed(1)}</span>
            <span className="anterior" style={{ fontSize: 10, marginLeft: 4 }}>
              KG
            </span>
            <span className="edit-pencil">›</span>
          </button>
        </td>
        <td>
          <button
            onClick={() =>
              setEditing(
                editing.row === i && editing.field === "reps"
                  ? { row: null, field: null }
                  : { row: i, field: "reps" }
              )
            }
            className="editable-cell"
            aria-label="Ajustar reps"
          >
            <span>{s.reps}</span>
            <span className="edit-pencil">›</span>
          </button>
        </td>
        <td className="anterior" style={{ textAlign: "right" }}>
          {s.anterior}
        </td>
      </tr>
      {editing.row === i && editing.field && (
        <tr className="edit-row">
          <td colSpan={4}>
            <div className="stepper-bar">
              <span className="label-meta" style={{ color: "var(--fg-muted)" }}>
                AJUSTAR {editing.field === "kg" ? "CARGA" : "REPS"} · SÉRIE{" "}
                {String(s.n).padStart(2, "0")}
              </span>
              <div className="stepper-grp">
                <button
                  className="step-btn"
                  onClick={() =>
                    adjust(i, editing.field!, editing.field === "kg" ? -0.5 : -1)
                  }
                  aria-label={editing.field === "kg" ? "−0.5 KG" : "−1 rep"}
                >
                  −
                </button>
                <span className="step-val mono">
                  {editing.field === "kg" ? s.kg.toFixed(1) : s.reps}
                  <span className="step-unit">
                    {editing.field === "kg" ? "KG" : "REPS"}
                  </span>
                </span>
                <button
                  className="step-btn"
                  onClick={() =>
                    adjust(i, editing.field!, editing.field === "kg" ? 0.5 : 1)
                  }
                  aria-label={editing.field === "kg" ? "+0.5 KG" : "+1 rep"}
                >
                  +
                </button>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
