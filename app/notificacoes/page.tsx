"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MobileTopBar } from "@/components/MobileTopBar";
import { NOTIFICATIONS } from "@/lib/mock-data";

export default function NotificationsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState("TUDO");
  const [hover, setHover] = useState<number | null>(null);
  const [readMap, setReadMap] = useState<Record<number, boolean>>({});

  const filters = ["TUDO", "TREINO", "CHAT", "SISTEMA"];
  const filtered =
    filter === "TUDO"
      ? NOTIFICATIONS
      : NOTIFICATIONS.filter((n) => n.cat === filter);

  const unreadCount = NOTIFICATIONS.filter(
    (n, i) => n.unread && !readMap[NOTIFICATIONS.indexOf(n)]
  ).length;

  function markAllAsRead() {
    const all: Record<number, boolean> = {};
    NOTIFICATIONS.forEach((_, i) => (all[i] = true));
    setReadMap(all);
  }

  return (
    <div className="forge">
      <MobileTopBar
        left={<span className="back-chev" onClick={() => router.back()}>«</span>}
        title="NOTIFICAÇÕES"
        right={
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.18em",
              cursor: "pointer",
            }}
            onClick={markAllAsRead}
          >
            MARCAR COMO LIDO
          </span>
        }
      />

      <div className="screen-body">
        <div className="subhead-chips">
          {filters.map((f) => (
            <button
              key={f}
              className={"chip " + (filter === f ? "is-active" : "")}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="screen-scroll">
          {filtered.map((n, i) => {
            const idx = NOTIFICATIONS.indexOf(n);
            const isRead = readMap[idx] || !n.unread;
            return (
              <div
                key={idx}
                className={
                  "notif-row row-zebra " + (hover === idx ? "is-hover-light" : "")
                }
                onMouseEnter={() => setHover(idx)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setReadMap((m) => ({ ...m, [idx]: true }))}
              >
                <div className="ts">{n.ts}</div>
                <div>
                  <div className="kicker">{n.cat}</div>
                  <div className="ttl">{n.ttl}</div>
                  <div className="body">{n.body}</div>
                </div>
                <div className={"unread-dot " + (isRead ? "is-read" : "")} />
              </div>
            );
          })}
          <div style={{ height: 24 }} />
        </div>
      </div>

      <div className="ticker is-bottom">
        <span>
          <span className="mono">{unreadCount}</span> NÃO LIDAS
        </span>
        <span>·</span>
        <span>
          <span className="mono">{NOTIFICATIONS.length}</span> NO TOTAL
        </span>
      </div>
    </div>
  );
}
