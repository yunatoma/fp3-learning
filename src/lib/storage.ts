"use client";

const WRONG_ANSWERS_KEY = "fp3_wrong_answers";

export function getWrongAnswerIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(WRONG_ANSWERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addWrongAnswer(id: string): void {
  if (typeof window === "undefined") return;
  const current = getWrongAnswerIds();
  if (!current.includes(id)) {
    localStorage.setItem(WRONG_ANSWERS_KEY, JSON.stringify([...current, id]));
  }
}

export function removeWrongAnswer(id: string): void {
  if (typeof window === "undefined") return;
  const current = getWrongAnswerIds();
  localStorage.setItem(
    WRONG_ANSWERS_KEY,
    JSON.stringify(current.filter((wid) => wid !== id))
  );
}

export function clearWrongAnswers(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(WRONG_ANSWERS_KEY);
}

export function getWrongAnswerCount(): number {
  return getWrongAnswerIds().length;
}
