import { useEffect } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { ChapterBody } from "@/components/chapter-body";
import { OpenPdf, OpenSample } from "@/components/open-pdf";
import { getChapter, getSubject, isGrade, isSubject } from "@/data/catalog";
import { lessonFor } from "@/data/lessons";
import { rememberChapter } from "@/lib/last-chapter";

export const Route = createFileRoute("/read/$grade/$subject/$slug")({
  component: ReadPage,
  head: ({ params }) => {
    const chapter = getChapter(params.grade, params.subject, params.slug);
    const subject = getSubject(params.subject);
    const title = chapter && subject ? `${chapter.title} · Class ${params.grade} ${subject.label} · Sutra` : "Sutra";
    return { meta: [{ title }] };
  },
});

function ReadPage() {
  const { grade, subject, slug } = Route.useParams();
  const chapter = getChapter(grade, subject, slug);
  const subjectMeta = getSubject(subject);
  const blocks = lessonFor(grade, subject, slug);

  useEffect(() => {
    if (!chapter || !isGrade(grade) || !isSubject(subject)) return;
    rememberChapter({ grade, subject, slug: chapter.slug, title: chapter.title });
  }, [chapter, grade, subject]);

  if (!chapter || !subjectMeta || !isGrade(grade) || !isSubject(subject)) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="font-display text-3xl">This chapter is not on the shelf.</h1>
        <Link to="/" className="mt-4 inline-block text-pen">
          Back to the library
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-5 py-6 pb-16">
      <Link
        to="/c/$grade/$subject"
        params={{ grade, subject }}
        className="inline-flex min-h-11 items-center gap-1 text-ink"
      >
        <ChevronLeft aria-hidden="true" className="size-5" />
        {subjectMeta.label}
      </Link>
      <p className="mt-4 text-sm tracking-widest text-pen uppercase">
        Class {grade} · {chapter.part}
      </p>
      <h1 className="mt-2 font-display text-4xl text-balance text-ink">{chapter.title}</h1>
      <div className="mt-6">
        {blocks ? (
          <ChapterBody blocks={blocks} />
        ) : (
          <div className="flex flex-col gap-5">
            <p className="text-lg text-ink">{chapter.points[0]}</p>
            <ul className="flex list-disc flex-col gap-2 pl-5 text-lg text-ink">
              {chapter.points.slice(1).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {chapter.formula ? (
              <figure className="border-y border-line py-4 text-center">
                <figcaption className="text-sm tracking-widest text-muted uppercase">{chapter.formula.name}</figcaption>
                <p className="mt-2 font-display text-2xl">{chapter.formula.expr}</p>
              </figure>
            ) : null}
          </div>
        )}
      </div>
      <section className="mt-10 border border-line bg-sheet p-4">
        <h2 className="font-display text-2xl">Open the chapter PDF</h2>
        <p className="mt-2 text-ink">
          The file is converted in this browser into HTML pages. Every printed page is shown, including diagrams. Nothing is uploaded, and there is no download.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          <OpenPdf label="Choose a PDF" title={chapter.title} />
          {chapter.sample ? <OpenSample label="Try the sample chapter" /> : null}
        </div>
      </section>
    </main>
  );
}
