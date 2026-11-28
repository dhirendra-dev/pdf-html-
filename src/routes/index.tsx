import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Atom, Dna, FlaskConical, Lock, Sigma } from "lucide-react";
import { OpenPdf, OpenSample } from "@/components/open-pdf";
import { SUBJECTS, countChapters, isGrade, isSubject, type Grade, type SubjectId } from "@/data/catalog";
import { recallChapter, type LastChapter } from "@/lib/last-chapter";

export const Route = createFileRoute("/")({ component: Home });

const ICONS = {
  physics: Atom,
  chemistry: FlaskConical,
  maths: Sigma,
  biology: Dna,
} as const;

function Home() {
  const [grade, setGrade] = useState<Grade>("11");
  const [last, setLast] = useState<LastChapter | null>(null);

  useEffect(() => {
    const saved = recallChapter();
    if (saved && isGrade(saved.grade) && isSubject(saved.subject)) setLast(saved);
  }, []);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-5 py-8">
      <p className="text-sm tracking-widest text-pen uppercase">Class 11 and 12 · PCMB</p>
      <h1 className="mt-2 font-display text-5xl text-ink italic">Sutra</h1>
      <p className="mt-4 max-w-xl text-lg text-ink">
        Open a textbook PDF and read every page as HTML, diagrams included. The file stays in this tab. There is no download.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <OpenPdf label="Open a textbook PDF" />
        <OpenSample />
      </div>
      {last ? (
        <Link
          to="/read/$grade/$subject/$slug"
          params={{ grade: last.grade, subject: last.subject, slug: last.slug }}
          className="mt-6 border border-line bg-sheet px-4 py-3 text-ink"
        >
          <span className="text-sm tracking-widest text-muted uppercase">Continue</span>
          <span className="mt-1 block text-lg">{last.title}</span>
        </Link>
      ) : null}
      <GradeSwitch grade={grade} onChange={setGrade} />
      <ul className="mt-4 border-t border-line">
        {SUBJECTS.map((subject) => {
          const Icon = ICONS[subject.id];
          const count = countChapters(grade, subject.id);
          return (
            <li key={subject.id} className="border-b border-line">
              <Link
                to="/c/$grade/$subject"
                params={{ grade, subject: subject.id }}
                className="flex min-h-16 items-center gap-4 py-4"
              >
                <Icon aria-hidden="true" className="size-6 shrink-0 text-ink" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-2xl">{subject.label}</span>
                  <span className="block text-sm text-muted">{subject.line}</span>
                </span>
                <span className="text-sm tabular-nums text-muted">{count}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 flex items-start gap-2 text-sm text-muted">
        <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <span>
          Sutra does not upload or store your PDF, and it never offers a file to save. The study notes are original guides, not a copy of any textbook.
        </span>
      </p>
    </main>
  );
}

function GradeSwitch({ grade, onChange }: { grade: Grade; onChange: (grade: Grade) => void }) {
  return (
    <div className="mt-8 inline-flex overflow-hidden border border-line" role="group" aria-label="Class">
      {(["11", "12"] as const).map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={grade === value}
          onClick={() => onChange(value)}
          className={
            grade === value
              ? "min-h-11 bg-ink px-4 text-paper"
              : "min-h-11 bg-sheet px-4 text-ink"
          }
        >
          Class {value}
        </button>
      ))}
    </div>
  );
}

export type { SubjectId };
