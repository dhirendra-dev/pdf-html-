import type { Grade, SubjectId } from "@/data/catalog";

const KEY = "sutra-last-chapter";

export type LastChapter = {
  grade: Grade;
  subject: SubjectId;
  slug: string;
  title: string;
};

export function rememberChapter(chapter: LastChapter) {
  try {
    localStorage.setItem(KEY, JSON.stringify(chapter));
  } catch {
    /* private mode */
  }
}

export function recallChapter(): LastChapter | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as LastChapter;
    if (!value || typeof value.slug !== "string" || typeof value.title !== "string") return null;
    if (value.grade !== "11" && value.grade !== "12") return null;
    return value;
  } catch {
    return null;
  }
}
