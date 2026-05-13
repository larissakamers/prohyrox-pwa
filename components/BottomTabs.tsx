"use client";

import { useRouter, usePathname } from "next/navigation";

type TabId = "treino" | "chat" | "perfil";

const TABS: { id: TabId; label: string; glyph: string; href: string }[] = [
  { id: "treino", label: "TREINO", glyph: "T", href: "/" },
  { id: "chat", label: "CHAT", glyph: "C", href: "/chat" },
  { id: "perfil", label: "PERFIL", glyph: "P", href: "/perfil" },
];

function activeTabFromPath(pathname: string): TabId {
  if (pathname.startsWith("/chat")) return "chat";
  if (pathname.startsWith("/perfil")) return "perfil";
  return "treino";
}

export function BottomTabs({ active }: { active?: TabId }) {
  const router = useRouter();
  const pathname = usePathname();
  const current = active ?? activeTabFromPath(pathname);

  return (
    <div className="bottom-tabs">
      {TABS.map((t) => (
        <button
          key={t.id}
          className={"tab-item " + (current === t.id ? "is-active" : "")}
          onClick={() => router.push(t.href)}
        >
          <span className="tab-glyph">{t.glyph}</span>
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}
