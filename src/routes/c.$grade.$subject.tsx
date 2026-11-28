import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { chaptersFor, getSubject, isGrade, isSubject, type Chapter } from "@/data/catalog";

export const Route = createFileRoute("/c/$grade/$subject")({
  component: SubjectPage,
  head: ({ params }) => ({
    meta: [{ title: pageTitle(params.grade, params.subject) }],
  }),
});

function pageTitle(grade: string, subject: string) {
  const meta = getSubject(subject);
  if (!meta || !isGrade(grade)) return "Sutra";
  return `Class ${grade} ${meta.label} · Sutra`;
}

function SubjectPage() {
  const { grade, subject } = Route.useParams();
  const meta = isSubject(subject) ? getSubject(subject) : undefined;
  const valid = isGrade(grade) && isSubject(subject) && Boolean(meta);
  const [query, setQuery] = useState("");
  const chapters = valid && isGrade(grade) && isSubject(subject) ? chaptersFor(grade, subject) : [];
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return chapters;
    return chapters.filter((chapter) =>
      `${chapter.title} ${chapter.part} ${chapter.points.join(" ")}`.toLowerCase().includes(needle),
    );
  }, [chapters, query]);

  if (!valid || !meta || !isGrade(grade) || !isSubject(subject)) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="font-display text-3xl">This subject is not on the shelf.</h1>
        <Link to="/" className="mt-4 inline-block text-pen">
          Back to the library
        </Link>
      </main>
    );
  }

  let part = "";

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-5 py-6">
      <Link to="/" className="inline-flex min-h-11 items-center gap-1 text-ink">
        <ChevronLeft aria-hidden="true" className="size-5" />
        Library
      </Link>
      <p className="mt-4 text-sm tracking-widest text-pen uppercase">Class {grade}</p>
      <h1 className="font-display text-4xl text-ink">{meta.label}</h1>
      <p className="mt-2 text-muted">{meta.line}</p>
      <label className="mt-6 block">
        <span className="sr-only">Search chapters</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search chapters"
          className="min-h-11 w-full border border-line bg-sheet px-3 text-ink"
        />
      </label>
      <ul className="mt-4 border-t border-line">
        {shown.map((chapter, index) => {
          const showPart = chapter.part !== part;
          part = chapter.part;
          return (
            <ChapterRow
              key={chapter.slug}
              chapter={chapter}
              grade={grade}
              subject={subject}
              index={chapters.findIndex((item) => item.slug === chapter.slug)}
              showPart={showPart || index === 0}
            />
          );
        })}
      </ul>
      {shown.length === 0 ? <p className="mt-6 text-ink">No chapter matches that.</p> : null}
    </main>
  );
}

function ChapterRow({
  chapter,
  grade,
  subject,
  index,
  showPart,
}: {
  chapter: Chapter;
  grade: string;
  subject: string;
  index: number;
  showPart: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <li className="border-b border-line">
      {showPart ? <p className="pt-4 text-sm tracking-widest text-muted uppercase">{chapter.part}</p> : null}
      <Link
        to="/read/$grade/$subject/$slug"
        params={{ grade, subject, slug: chapter.slug }}
        className="flex min-h-16 items-baseline gap-4 py-4"
      >
        <span className="w-8 shrink-0 tabular-nums text-muted">{number}</span>
        <span className="min-w-0">
          <span className="block text-lg text-ink">{chapter.title}</span>
          <span className="mt-1 block text-sm text-muted">{chapter.points[0]}</span>
        </span>
      </Link>
    </li>
  );
}
