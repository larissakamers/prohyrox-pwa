// All mock data for the Prohyrox PWA.
// Centralized here so any screen can pull from the same fixtures.

export type Workout = {
  letter: string;
  name: string;
  count: number;
  dur: string;
  status: "" | "HOJE" | "CONCLUÍDO";
};

export const WORKOUTS: Workout[] = [
  { letter: "A", name: "SUPERIORES", count: 7, dur: "52 min", status: "HOJE" },
  { letter: "B", name: "INFERIORES", count: 6, dur: "58 min", status: "" },
  { letter: "C", name: "PUSH", count: 6, dur: "48 min", status: "CONCLUÍDO" },
  { letter: "D", name: "PULL", count: 6, dur: "50 min", status: "CONCLUÍDO" },
  { letter: "E", name: "PERNAS", count: 7, dur: "62 min", status: "" },
  { letter: "F", name: "CORE", count: 5, dur: "32 min", status: "" },
];

export const PROGRAM = {
  name: "FORÇA",
  edition: "04",
  weekCurrent: 3,
  weekTotal: 8,
  meso: "HIPERTROFIA",
  workoutsDone: 12,
  workoutsTotal: 40,
  progressPct: 37,
};

export type SetRow = { n: number; kg: number; reps: number; anterior: string };

export const DEFAULT_SETS: SetRow[] = [
  { n: 1, kg: 72.5, reps: 10, anterior: "70 × 10" },
  { n: 2, kg: 72.5, reps: 10, anterior: "70 × 10" },
  { n: 3, kg: 72.5, reps: 8, anterior: "70 × 8" },
  { n: 4, kg: 75.0, reps: 6, anterior: "72.5 × 6" },
];

export type Exercise = {
  id: string;
  name: string;
  group: string;
  targetSets: number;
  targetReps: number;
  protocolo?: string;
  /** Demonstration GIF — full URL, used as <img src>. */
  gifUrl?: string;
};

const GIF_BASE = "https://small-buzzard-727.convex.cloud/api/storage/";

export const WORKOUT_EXERCISES: Record<string, Exercise[]> = {
  A: [
    { id: "supino-reto", name: "SUPINO RETO", group: "PEITORAL · TRÍCEPS · OMBRO ANT.", targetSets: 4, targetReps: 10, protocolo: "Punho neutro, descer controlado até o peito. Pausa de 1s na base. Subida explosiva sem travar cotovelo.", gifUrl: GIF_BASE + "1877e36f-fb01-49c4-81c7-36f9ee18ea7e" },
    { id: "crucifixo-inclinado", name: "CRUCIFIXO INCLINADO", group: "PEITORAL", targetSets: 4, targetReps: 12, protocolo: "Banco a 30°. Cotovelos levemente flexionados. Abertura controlada, fechamento até o ponto de pico de contração.", gifUrl: GIF_BASE + "0b710ba7-2b21-45a3-bf95-acdd379ec13b" },
    { id: "desenv-arnold", name: "DESENVOLVIMENTO ARNOLD", group: "OMBRO ANT. · MÉDIO", targetSets: 3, targetReps: 10, protocolo: "Rotação completa de punho na subida. Pausa de 1s no topo. Descer até linha do queixo.", gifUrl: GIF_BASE + "8ba8be6f-88e2-49f2-aee4-680e358d0105" },
    { id: "triceps-polia", name: "TRÍCEPS POLIA", group: "TRÍCEPS", targetSets: 4, targetReps: 12, protocolo: "Cotovelo fixo junto ao tronco. Estender até o lock-out, contrair 1s. Subida controlada.", gifUrl: GIF_BASE + "31e248d2-8ceb-4e0a-ab51-c0a21c6ec309" },
    { id: "elevacao-lateral", name: "ELEVAÇÃO LATERAL", group: "DELTOIDE MÉDIO", targetSets: 3, targetReps: 15, protocolo: "Cotovelos levemente acima do punho. Subir até linha do ombro, descer em 2s.", gifUrl: GIF_BASE + "addbfc04-eee5-4c5c-a3e6-5481f3321b48" },
    { id: "corda-francesa", name: "CORDA FRANCESA", group: "TRÍCEPS · LONGA PORÇÃO", targetSets: 3, targetReps: 12, protocolo: "Cotovelos apontando para o teto. Descer atrás da cabeça, estender forte.", gifUrl: GIF_BASE + "b9ee399d-81b7-4bda-82ef-db142f11adab" },
    { id: "peso-morto-stiff", name: "PESO MORTO STIFF", group: "POSTERIOR · LOMBAR", targetSets: 3, targetReps: 10, protocolo: "Joelhos semiflexionados. Quadril para trás. Descer até sentir alongamento, subir contraindo glúteo.", gifUrl: GIF_BASE + "19e21038-b937-42a4-8621-ce8b1b17c39f" },
  ],
  B: [
    { id: "agachamento", name: "AGACHAMENTO LIVRE", group: "QUADRÍCEPS · GLÚTEO · CORE", targetSets: 5, targetReps: 5, gifUrl: GIF_BASE + "e4c5b626-951d-4e49-973b-464b0680559d" },
    { id: "leg-press", name: "LEG PRESS 45°", group: "QUADRÍCEPS · GLÚTEO", targetSets: 4, targetReps: 10, gifUrl: GIF_BASE + "c1edc6c2-b682-49b5-b286-ff2c5fb66ec2" },
    { id: "stiff", name: "STIFF", group: "POSTERIOR", targetSets: 4, targetReps: 10, gifUrl: GIF_BASE + "19e21038-b937-42a4-8621-ce8b1b17c39f" },
    { id: "cadeira-extensora", name: "CADEIRA EXTENSORA", group: "QUADRÍCEPS", targetSets: 3, targetReps: 15, gifUrl: GIF_BASE + "9605a83a-af0d-48b2-8dd3-20a5f9bac94d" },
    { id: "panturrilha-pe", name: "PANTURRILHA EM PÉ", group: "PANTURRILHA", targetSets: 4, targetReps: 15, gifUrl: GIF_BASE + "c5245bfd-fe6f-42a4-8c02-5631d4ac8447" },
    { id: "abdutora", name: "ABDUTORA", group: "GLÚTEO MÉDIO", targetSets: 3, targetReps: 20, gifUrl: GIF_BASE + "e55e7387-ea14-4faa-abc3-de22929e2b31" },
  ],
  C: [
    { id: "supino-incl", name: "SUPINO INCLINADO", group: "PEITORAL SUP. · TRÍCEPS", targetSets: 4, targetReps: 8, gifUrl: GIF_BASE + "0763527d-a501-4e52-8e11-dc0e704054a1" },
    { id: "desenv-militar", name: "DESENV. MILITAR", group: "OMBRO", targetSets: 4, targetReps: 8, gifUrl: GIF_BASE + "b0bff805-6466-4a2a-be31-3387d858d11c" },
    { id: "tricep-corda", name: "TRÍCEPS CORDA", group: "TRÍCEPS", targetSets: 3, targetReps: 12, gifUrl: GIF_BASE + "06600d53-d837-4c6f-a61e-27aa84ec1387" },
    { id: "fly-peck", name: "FLY PECK-DECK", group: "PEITORAL", targetSets: 3, targetReps: 12, gifUrl: GIF_BASE + "b78e3ee9-7b63-4e8d-9b7d-d52e51f38601" },
    { id: "elev-frontal", name: "ELEVAÇÃO FRONTAL", group: "OMBRO ANT.", targetSets: 3, targetReps: 12, gifUrl: GIF_BASE + "acad2e92-0364-45dc-929d-48ba422a1f45" },
    { id: "mergulho-paralela", name: "MERGULHO PARALELA", group: "TRÍCEPS · PEITORAL INF.", targetSets: 3, targetReps: 10, gifUrl: GIF_BASE + "c06a3fe0-5898-4e89-844f-e7562e6643bf" },
  ],
  D: [
    { id: "barra-fixa", name: "BARRA FIXA", group: "DORSAL · BÍCEPS", targetSets: 4, targetReps: 8, gifUrl: GIF_BASE + "25ff969e-2963-4e53-87f3-0c24612d4db5" },
    { id: "remada-curvada", name: "REMADA CURVADA", group: "DORSAL · TRAPÉZIO", targetSets: 4, targetReps: 10, gifUrl: GIF_BASE + "96b2e054-4c69-4650-b0b8-2e094988ceef" },
    { id: "puxada-frontal", name: "PUXADA FRONTAL", group: "DORSAL", targetSets: 3, targetReps: 10, gifUrl: GIF_BASE + "38113b56-3ffc-4d18-8106-8889f7d6e499" },
    { id: "rosca-direta", name: "ROSCA DIRETA", group: "BÍCEPS", targetSets: 4, targetReps: 10, gifUrl: GIF_BASE + "65e86589-e16b-4d8c-be5b-a8511efefee1" },
    { id: "remada-cavalinho", name: "REMADA CAVALINHO", group: "DORSAL · TRAPÉZIO", targetSets: 3, targetReps: 12, gifUrl: GIF_BASE + "69c7f3d7-2397-4c97-8354-6d1ee73aad3c" },
    { id: "rosca-martelo", name: "ROSCA MARTELO", group: "BÍCEPS · ANTEBRAÇO", targetSets: 3, targetReps: 12, gifUrl: GIF_BASE + "841e62e8-1f28-4355-a220-c84845c98913" },
  ],
  E: [
    { id: "agach-frontal", name: "AGACHAMENTO FRONTAL", group: "QUADRÍCEPS · CORE", targetSets: 4, targetReps: 6, gifUrl: GIF_BASE + "cc0d660d-a114-4a8f-aacb-2116ef900430" },
    { id: "afundo-bulgaro", name: "AFUNDO BÚLGARO", group: "QUADRÍCEPS · GLÚTEO", targetSets: 3, targetReps: 12, gifUrl: GIF_BASE + "e8d5fbf7-ae7e-4c38-b2e2-6492a3a18a66" },
    { id: "mesa-flexora", name: "MESA FLEXORA", group: "POSTERIOR", targetSets: 4, targetReps: 12, gifUrl: GIF_BASE + "eb198e07-178e-48c9-8d32-c254ae55fd46" },
    { id: "elev-pelvica", name: "ELEVAÇÃO PÉLVICA", group: "GLÚTEO", targetSets: 4, targetReps: 12, gifUrl: GIF_BASE + "2c451ec5-208b-43ab-aa21-5c973ffcbda8" },
    { id: "cadeira-extensora-e", name: "CADEIRA EXTENSORA", group: "QUADRÍCEPS", targetSets: 3, targetReps: 15, gifUrl: GIF_BASE + "9605a83a-af0d-48b2-8dd3-20a5f9bac94d" },
    { id: "panturrilha-sentado", name: "PANTURRILHA SENTADO", group: "PANTURRILHA", targetSets: 4, targetReps: 20, gifUrl: GIF_BASE + "a06fb026-ec13-4553-b05a-58f0e2e8b6b8" },
    { id: "abd-quadril", name: "ABDUÇÃO QUADRIL", group: "GLÚTEO MÉDIO", targetSets: 3, targetReps: 20, gifUrl: GIF_BASE + "ed3bbcbd-4c0c-44a0-9b65-b355d0e393fa" },
  ],
  F: [
    { id: "prancha", name: "PRANCHA ABDOMINAL", group: "CORE", targetSets: 3, targetReps: 60, gifUrl: GIF_BASE + "7b7b8bde-934d-4997-b018-aa3ce6cece51" },
    { id: "ab-canivete", name: "ABDOMINAL CANIVETE", group: "RETO ABDOMINAL", targetSets: 4, targetReps: 15, gifUrl: GIF_BASE + "2561d463-419f-40c5-a31e-a9c22a582a38" },
    { id: "ab-obliquo", name: "ABDOMINAL OBLÍQUO", group: "OBLÍQUOS", targetSets: 3, targetReps: 20, gifUrl: GIF_BASE + "64efb82e-3e68-4230-95bd-c0b2e09fac6a" },
    { id: "mountain-climber", name: "MOUNTAIN CLIMBER", group: "CORE · CARDIO", targetSets: 4, targetReps: 30, gifUrl: GIF_BASE + "c5175a20-96aa-4a67-abf5-38296db8e0bc" },
    { id: "elev-pernas", name: "ELEVAÇÃO DE PERNAS", group: "ABDOME INFERIOR", targetSets: 3, targetReps: 15, gifUrl: GIF_BASE + "e0ad9bad-36bc-4d85-be51-ad2b560479bd" },
  ],
};

export function getWorkoutByLetter(letter: string) {
  return WORKOUTS.find((w) => w.letter === letter.toUpperCase());
}

export function defaultSetsForExercise(ex: Exercise): SetRow[] {
  return Array.from({ length: ex.targetSets }).map((_, i) => ({
    n: i + 1,
    kg: 72.5,
    reps: ex.targetReps,
    anterior: `70 × ${ex.targetReps}`,
  }));
}

export const COMPLETED_STATS = [
  { lbl: "VOLUME TOTAL", val: "8,420", unit: "KG", badge: false },
  { lbl: "TEMPO TOTAL", val: "54:12", unit: "MM:SS", badge: false },
  { lbl: "SÉRIES", val: "28", unit: "FEITAS", badge: false },
  { lbl: "PR'S", val: "02", unit: "BATIDOS", badge: true },
];

export const COMPLETED_EXERCISES = [
  { nm: "SUPINO RETO", vals: "4 × 8 · 75 KG", delta: "▲ +2.5" },
  { nm: "CRUCIFIXO INCLINADO", vals: "4 × 12 · 16 KG", delta: "▲ +2.0" },
  { nm: "DESENV. ARNOLD", vals: "3 × 10 · 22 KG", delta: "= 0.0" },
  { nm: "TRÍCEPS POLIA", vals: "4 × 12 · 32 KG", delta: "▲ +2.5" },
  { nm: "ELEVAÇÃO LATERAL", vals: "3 × 15 · 10 KG", delta: "▼ -1.0" },
  { nm: "CORDA FRANCESA", vals: "3 × 12 · 18 KG", delta: "= 0.0" },
  { nm: "PESO MORTO STIFF", vals: "3 × 10 · 70 KG", delta: "▲ +5.0" },
];

export const SESSIONS = [
  { date: "04 NOV", day: "QUA", letter: "A", name: "SUPERIORES", dur: "00:51:32", vol: "8.420", rpe: 7, status: "EM ANDAMENTO" },
  { date: "03 NOV", day: "TER", letter: "B", name: "INFERIORES", dur: "00:58:14", vol: "9.812", rpe: 8, status: "OK" },
  { date: "02 NOV", day: "SEG", letter: "A", name: "SUPERIORES", dur: "00:52:08", vol: "8.210", rpe: 7, status: "OK" },
  { date: "31 OUT", day: "SAB", letter: "F", name: "CORE", dur: "00:32:44", vol: "3.140", rpe: 6, status: "OK" },
  { date: "30 OUT", day: "SEX", letter: "E", name: "PERNAS", dur: "01:02:18", vol: "11.420", rpe: 9, status: "OK" },
  { date: "28 OUT", day: "QUA", letter: "A", name: "SUPERIORES", dur: "00:49:32", vol: "8.080", rpe: 7, status: "OK" },
  { date: "27 OUT", day: "TER", letter: "B", name: "INFERIORES", dur: "00:54:14", vol: "9.640", rpe: 8, status: "OK" },
  { date: "26 OUT", day: "SEG", letter: "A", name: "SUPERIORES", dur: "00:48:22", vol: "7.940", rpe: 6, status: "OK" },
  { date: "23 OUT", day: "SEX", letter: "E", name: "PERNAS", dur: "00:58:48", vol: "10.880", rpe: 8, status: "OK" },
  { date: "22 OUT", day: "QUI", letter: "—", name: "DESCANSO", dur: "—", vol: "—", rpe: 0, status: "SKIP" },
  { date: "21 OUT", day: "QUA", letter: "A", name: "SUPERIORES", dur: "00:46:08", vol: "7.620", rpe: 6, status: "OK" },
  { date: "20 OUT", day: "TER", letter: "B", name: "INFERIORES", dur: "00:56:32", vol: "9.420", rpe: 8, status: "OK" },
];

export const NOTIFICATIONS = [
  { ts: "14:32", cat: "TREINO", ttl: "DESCANSO ENCERRADO", body: "Série 02 do supino reto — pronto para a próxima.", unread: true },
  { ts: "11:08", cat: "CHAT", ttl: "LARISSA · COACH", body: "Ajustei o volume da quarta na sua planilha. Confere o feedback do squat.", unread: true },
  { ts: "09:14", cat: "SISTEMA", ttl: "BACKUP CONCLUÍDO", body: "Histórico de 12 semanas sincronizado. 1,248 séries registradas.", unread: true },
  { ts: "ONT", cat: "TREINO", ttl: "PR REGISTRADO", body: "Levantamento terra · 140 kg × 5. Maior carga absoluta em 8 semanas.", unread: false },
  { ts: "ONT", cat: "CHAT", ttl: "LARISSA · COACH", body: "Bom trabalho ontem. Lembra de subir vídeo do agachamento essa semana.", unread: false },
  { ts: "03 NOV", cat: "SISTEMA", ttl: "PROTOCOLO RENOVADO", body: "Meso FORÇA / 04 iniciado. 8 semanas · 5 sessões / semana.", unread: false },
  { ts: "01 NOV", cat: "TREINO", ttl: "DELOAD APLICADO", body: "Volume reduzido em 35% pela semana 04. Foco em técnica.", unread: false },
];

export const RECORDS = [
  { lift: "SUPINO RETO", cat: "FORÇA", val: "110", unit: "KG × 5", prev: "105 × 5", delta: "+5", date: "12 OUT 2026" },
  { lift: "AGACHAMENTO", cat: "FORÇA", val: "150", unit: "KG × 5", prev: "145 × 5", delta: "+5", date: "08 OUT 2026" },
  { lift: "LEVANT. TERRA", cat: "FORÇA", val: "180", unit: "KG × 3", prev: "175 × 3", delta: "+5", date: "22 OUT 2026" },
  { lift: "OVERHEAD PRESS", cat: "FORÇA", val: "65", unit: "KG × 5", prev: "62.5 × 5", delta: "+2.5", date: "15 OUT 2026" },
  { lift: "REMADA CURVADA", cat: "FORÇA", val: "90", unit: "KG × 6", prev: "87.5 × 6", delta: "+2.5", date: "29 OUT 2026" },
  { lift: "5K · CORRIDA", cat: "CARDIO", val: "21:48", unit: "MIN", prev: "22:14", delta: "−26S", date: "03 NOV 2026" },
  { lift: "1K · ERG.", cat: "CARDIO", val: "03:42", unit: "MIN", prev: "03:48", delta: "−06S", date: "27 OUT 2026" },
  { lift: "HYROX SIM. COMPLETA", cat: "HYROX", val: "01:18:42", unit: "H", prev: "01:21:08", delta: "−02:26", date: "18 SET 2026" },
  { lift: "SLED PUSH 50M", cat: "HYROX", val: "21", unit: "S", prev: "23", delta: "−02S", date: "11 SET 2026" },
];

export const MEASURES = [
  { lbl: "PESO", val: "82.4", unit: "KG", delta: "▼ -1.2", series: [85.4, 85.0, 84.6, 84.8, 84.2, 83.8, 83.6, 83.4, 83.0, 82.9, 82.7, 82.4] },
  { lbl: "% GORDURA", val: "16.8", unit: "%", delta: "▼ -0.6", series: [18.4, 18.2, 18.0, 17.9, 17.7, 17.6, 17.4, 17.3, 17.2, 17.0, 16.9, 16.8] },
  { lbl: "MASSA MAG.", val: "68.6", unit: "KG", delta: "▲ +0.4", series: [67.2, 67.4, 67.6, 67.5, 67.8, 67.9, 68.0, 68.2, 68.3, 68.4, 68.5, 68.6] },
  { lbl: "CINTURA", val: "82", unit: "CM", delta: "▼ -1", series: [85, 85, 84, 84, 83, 83, 83, 83, 82, 82, 82, 82] },
  { lbl: "QUADRIL", val: "98", unit: "CM", delta: "", series: [98, 98, 98, 99, 98, 98, 98, 98, 98, 98, 98, 98] },
  { lbl: "ALTURA", val: "178", unit: "CM", delta: "", series: [178, 178, 178, 178, 178, 178, 178, 178, 178, 178, 178, 178] },
];

export const SEGMENTS = [
  { lbl: "BRAÇO D.", val: "38.2 / 38.0", unit: "CM", note: "FLEX / RELAX" },
  { lbl: "BRAÇO E.", val: "37.8 / 37.6", unit: "CM", note: "FLEX / RELAX" },
  { lbl: "COXA D.", val: "59.4", unit: "CM", note: "PONTO MÉDIO" },
  { lbl: "COXA E.", val: "59.0", unit: "CM", note: "PONTO MÉDIO" },
  { lbl: "PANTURR. D.", val: "39.2", unit: "CM", note: "" },
  { lbl: "PANTURR. E.", val: "39.0", unit: "CM", note: "" },
  { lbl: "OMBROS", val: "118", unit: "CM", note: "BIACROMIAL" },
  { lbl: "PESCOÇO", val: "39.0", unit: "CM", note: "" },
];

export const MEASURE_HISTORY = [
  { date: "03 NOV", peso: "82.4", bf: "16.8" },
  { date: "20 OUT", peso: "83.0", bf: "17.0" },
  { date: "06 OUT", peso: "83.6", bf: "17.4" },
  { date: "22 SET", peso: "84.2", bf: "17.7" },
  { date: "08 SET", peso: "84.8", bf: "17.9" },
  { date: "25 AGO", peso: "85.4", bf: "18.4" },
];

export const MEASURE_FILES = [
  { type: "PDF", name: "BIOIMP_03NOV2026.PDF", size: "1.2 MB", date: "03 NOV" },
  { type: "JPG", name: "EVOL_FRONTAL_03NOV.JPG", size: "3.4 MB", date: "03 NOV" },
  { type: "JPG", name: "EVOL_LATERAL_03NOV.JPG", size: "3.1 MB", date: "03 NOV" },
  { type: "PDF", name: "EXAME_SANGUE_OUT26.PDF", size: "820 KB", date: "18 OUT" },
];

export const ANAMNESE = [
  { k: "DATA NASC.", v: "14 / 03 / 1991", sub: "35 ANOS" },
  { k: "SEXO BIOLÓG.", v: "MASCULINO" },
  { k: "OCUPAÇÃO", v: "ENGENHEIRO", sub: "SEDENTÁRIO 8H / DIA" },
  { k: "TREINO PRÉV.", v: "08 ANOS", sub: "MUSCULAÇÃO + CORRIDA" },
  { k: "FREQUÊNCIA", v: "5 × SEMANA", sub: "SEG · TER · QUI · SEX · SÁB" },
  { k: "OBJETIVO", v: "HIPERTROFIA", sub: "GANHO MAGRO · 06 MESES" },
  { k: "EXP. HYROX", v: "INTERMEDIÁRIO", sub: "01 PROVA · 01:18:42" },
];

export const CONDITIONS = [
  { k: "LESÕES PRÉV.", v: "OMBRO DIR.", sub: "TENDINITE · 2022 · RESOLVIDA" },
  { k: "RESTRIÇÕES", v: "AGACH. PROF.", sub: "AMPLITUDE LIMITADA À 90°" },
  { k: "MEDICAMENTOS", v: "NENHUM" },
  { k: "ALERGIAS", v: "NENHUMA" },
  { k: "SONO MÉDIO", v: "7.2 H", sub: "DESVIO ±0.8" },
  { k: "PERCEPÇÃO ESTR.", v: "MODERADA", sub: "ESCALA 06 / 10" },
];

export const CHAT_TURNS = [
  { who: "sys", ts: "ONT · 21:14", body: "PROTOCOLO RENOVADO · MESO FORÇA / 04" },
  { who: "coach", ts: "ONT · 21:16", body: "Boa tarde. Subi o novo bloco — 8 semanas, 5 sessões. Foco em força máxima nas primeiras 3." },
  { who: "coach", ts: "ONT · 21:16", body: "Lembra do que combinamos: vídeo do agachamento na quarta. Quero ver profundidade." },
  { who: "me", ts: "ONT · 21:42", body: "Fechado. Faço quarta cedo." },
  { who: "me", ts: "ONT · 21:42", body: "Cargas iniciais da semana 01 mantém de onde paramos?" },
  { who: "coach", ts: "ONT · 22:08", body: "Mantém. Quero +2.5 no supino se sair limpo. Stiff sobe pra 70." },
  { who: "sys", ts: "HOJE · 09:14", body: "BACKUP CONCLUÍDO · 1.248 SÉRIES" },
  { who: "coach", ts: "HOJE · 11:08", body: "Ajustei o volume da quarta na planilha. Confere o feedback do squat quando puder." },
  { who: "me", ts: "HOJE · 13:51", body: "Vendo agora. Posso aumentar a pausa pra 2 min nas séries pesadas?" },
  { who: "coach", ts: "HOJE · 14:02", body: 'Pode. 2\'-2\'30" nos top sets, 90s nos backoffs.' },
] as const;
