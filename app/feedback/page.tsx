"use client";

import { useRouter } from "next/navigation";
import { FeedbackPanel } from "@/components/FeedbackPanel";

export default function FeedbackPage() {
  const router = useRouter();

  return (
    <FeedbackPanel
      contextLine="SÉRIE 04 DE 04 · SUPINO RETO"
      detailLine="EXECUÇÃO REGISTRADA · 72.5 KG × 8 REPS"
      onSave={() => router.push("/treino/concluido")}
      onClose={() => router.back()}
    />
  );
}
