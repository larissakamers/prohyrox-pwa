"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MobileTopBar } from "@/components/MobileTopBar";
import { BottomTabs } from "@/components/BottomTabs";
import { CHAT_TURNS } from "@/lib/mock-data";

export default function ChatPage() {
  const router = useRouter();
  const [draft, setDraft] = useState("");
  const [hover, setHover] = useState<number | null>(null);
  const [turns, setTurns] = useState<{ who: string; ts: string; body: string }[]>(
    () => [...CHAT_TURNS]
  );

  function send() {
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setTurns((t) => [...t, { who: "me", ts: `HOJE · ${hh}:${mm}`, body: text }]);
    setDraft("");
  }

  return (
    <div className="forge">
      <MobileTopBar
        left={<span className="back-chev" onClick={() => router.back()}>«</span>}
        title={
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <span
              className="ph-avatar"
              style={{ width: 24, height: 24, fontSize: 9 }}
            >
              LM
            </span>
            <span>LARISSA · COACH</span>
          </span>
        }
        right={<span className="kebab">···</span>}
      />

      <div className="screen-body" style={{ background: "var(--bg)" }}>
        <div className="screen-scroll" style={{ padding: "12px 0 8px" }}>
          <div
            style={{
              padding: "6px 16px 14px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ flex: 1, height: 1, background: "#000" }} />
            <span
              className="mono"
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              04 / NOV
            </span>
            <div style={{ flex: 1, height: 1, background: "#000" }} />
          </div>
          {turns.map((t, i) => {
            if (t.who === "sys") {
              return (
                <div
                  key={i}
                  style={{ padding: "14px 16px", textAlign: "center" }}
                >
                  <div
                    className="stripes-h stripes-3-black"
                    style={{ width: 40, margin: "0 auto 8px" }}
                  >
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="label-micro">{t.ts}</div>
                  <div className="label-meta" style={{ marginTop: 6 }}>
                    {t.body}
                  </div>
                </div>
              );
            }
            const mine = t.who === "me";
            const hov = hover === i;
            return (
              <div
                key={i}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                style={{
                  padding: "8px 16px",
                  display: "flex",
                  flexDirection: mine ? "row-reverse" : "row",
                  gap: 10,
                  alignItems: "flex-start",
                }}
              >
                {!mine && (
                  <span
                    className="ph-avatar"
                    style={{
                      width: 32,
                      height: 32,
                      fontSize: 10,
                      flex: "0 0 32px",
                    }}
                  >
                    LM
                  </span>
                )}
                {mine && (
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      flex: "0 0 32px",
                      border: "1px solid #000",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 900,
                      fontSize: 11,
                      letterSpacing: "0.1em",
                    }}
                  >
                    EU
                  </span>
                )}
                <div style={{ maxWidth: "78%" }}>
                  <div
                    className="label-micro"
                    style={{
                      textAlign: mine ? "right" : "left",
                      marginBottom: 4,
                    }}
                  >
                    {mine ? "VOCÊ" : "LARISSA"} ·{" "}
                    <span className="mono" style={{ letterSpacing: "0.04em" }}>
                      {t.ts}
                    </span>
                  </div>
                  <div
                    className={hov ? "is-hover-light" : ""}
                    style={{
                      border: "1px solid #000",
                      background: mine ? "#000" : "#fff",
                      color: mine ? "#fff" : "#000",
                      padding: "10px 12px",
                      fontSize: 13,
                      lineHeight: 1.45,
                    }}
                  >
                    {t.body}
                  </div>
                </div>
              </div>
            );
          })}

          <div
            style={{
              padding: "4px 16px 16px",
              display: "flex",
              gap: 10,
              alignItems: "center",
            }}
          >
            <span
              className="ph-avatar"
              style={{ width: 32, height: 32, fontSize: 10, flex: "0 0 32px" }}
            >
              LM
            </span>
            <div
              style={{
                border: "1px solid var(--border)",
                padding: "10px 12px",
                display: "inline-flex",
                gap: 6,
                alignItems: "center",
              }}
            >
              <span className="label-micro">DIGITANDO</span>
              <span style={{ display: "inline-flex", gap: 3 }}>
                <span
                  style={{
                    width: 4,
                    height: 4,
                    background: "#000",
                    animation: "blink 1.4s infinite both",
                  }}
                />
                <span
                  style={{
                    width: 4,
                    height: 4,
                    background: "#000",
                    animation: "blink 1.4s 0.2s infinite both",
                  }}
                />
                <span
                  style={{
                    width: 4,
                    height: 4,
                    background: "#000",
                    animation: "blink 1.4s 0.4s infinite both",
                  }}
                />
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 8,
            padding: "12px 16px",
            background: "#000",
            flex: "0 0 auto",
          }}
        >
          <textarea
            className="composer"
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="ENVIAR MENSAGEM PARA O PERSONAL"
            style={{ minHeight: 44, padding: "12px 14px", fontSize: 13 }}
          />
          <button
            className="btn-solid"
            onClick={send}
            style={{
              width: 56,
              padding: 0,
              height: 44,
              background: "#fff",
              color: "#000",
              justifyContent: "center",
            }}
          >
            <span className="chev2" style={{ fontSize: 18 }}>
              »
            </span>
          </button>
        </div>
      </div>

      <BottomTabs active="chat" />

      <style jsx global>{`
        @keyframes blink {
          0%, 80%, 100% { opacity: 0.2; }
          40% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
