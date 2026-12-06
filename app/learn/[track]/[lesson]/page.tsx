import Link from "next/link";
import { notFound } from "next/navigation";
import LessonSidebar from "@/components/LessonSidebar";
import MarkComplete from "@/components/MarkComplete";
import MermaidDiagrams from "@/components/MermaidDiagrams";
import { lessonId, practiceHref } from "@/lib/catalog";
import { LESSONS, getLesson } from "@/lib/content";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ track: l.track, lesson: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ track: string; lesson: string }> }) {
  const { track, lesson } = await params;
  const found = getLesson(track, lesson);
  return found ? { title: found.lesson.title, description: found.lesson.summary } : { title: "Lesson" };
}

export default async function LessonPage({ params }: { params: Promise<{ track: string; lesson: string }> }) {
  const { track, lesson: slug } = await params;
  const found = getLesson(track, slug);
  if (!found) notFound();
  const { lesson, prev, next } = found;
  const id = lessonId(lesson.track, lesson.slug);

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-12 xl:grid-cols-[240px_minmax(0,1fr)_200px]">
      <aside className="lg:row-span-2">
        <LessonSidebar currentTrack={lesson.track} currentLesson={lesson.slug} />
      </aside>

      <article className="min-w-0">
        <nav className="text-sm text-navy/60" aria-label="Breadcrumb">
          <Link href="/learn" className="hover:text-navy">Learn</Link> <span aria-hidden>/</span>{" "}
          <Link href={`/learn/${lesson.track}`} className="hover:text-navy">{lesson.trackName}</Link>
        </nav>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{lesson.title}</h1>
        <p className="mt-3 text-lg text-navy/75">{lesson.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-navy/5 px-3 py-1">{lesson.readTime} min read</span>
          <span className="rounded-full bg-navy/5 px-3 py-1">{lesson.level === "All" ? "All levels" : lesson.level}</span>
          {lesson.tags.slice(0, 4).map((t) => (
            <span key={t} className="rounded-full border border-navy/10 px-3 py-1 text-navy/60">#{t}</span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={`/ask?lesson=${encodeURIComponent(id)}`}
            className="btn btn-primary btn-sm"
          >
            Ask about this lesson
          </Link>
          <MarkComplete id={id} />
        </div>

        {/* Mobile / tablet table of contents */}
        <details className="mt-6 card p-4 xl:hidden">
          <summary className="cursor-pointer text-sm font-semibold">On this page</summary>
          <TocList toc={lesson.toc} />
        </details>

        <div
          className="prose prose-lg mt-8 max-w-[68ch] prose-headings:font-serif prose-h2:mt-12 prose-h2:border-t prose-h2:border-navy/10 prose-h2:pt-8 prose-a:decoration-gold prose-a:underline-offset-4"
          dangerouslySetInnerHTML={{ __html: lesson.html }}
        />
        {lesson.hasDiagrams && <MermaidDiagrams key={id} />}

        <section id="practice" className="mt-12 max-w-[68ch] scroll-mt-[128px] lg:scroll-mt-[104px]">
          <h2 className="font-serif text-2xl font-bold">Practice questions</h2>
          <p className="mt-1 text-navy/70">Answer one in a mock interview and get graded instantly.</p>
          <ol className="mt-5 space-y-3">
            {lesson.practiceQuestions.map((q, i) => (
              <li key={q} className="flex flex-col gap-3 card p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-medium">
                  <span className="mr-2 font-serif text-gold-dark">{i + 1}.</span>
                  {q}
                </p>
                <Link
                  href={practiceHref(lesson.track, q)}
                  className="btn btn-primary btn-sm shrink-0"
                >
                  Practice this →
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-10 flex max-w-[68ch] flex-col items-start gap-4 rounded-2xl bg-navy/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-medium">Finished reading?</p>
          <MarkComplete id={id} />
        </div>

        <nav className="mt-8 grid max-w-[68ch] gap-3 sm:grid-cols-2" aria-label="Lesson navigation">
          {prev ? (
            <Link href={prev.href} className="rounded-xl border border-navy/10 p-4 transition hover:border-gold">
              <span className="text-xs text-navy/50">← Previous</span>
              <span className="mt-1 block text-sm font-semibold">{prev.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={next.href} className="rounded-xl border border-navy/10 p-4 text-right transition hover:border-gold">
              <span className="text-xs text-navy/50">{next.track !== lesson.track ? `Next track: ${next.trackName} →` : "Next →"}</span>
              <span className="mt-1 block text-sm font-semibold">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      </article>

      <aside className="hidden xl:block">
        <div className="sticky top-[104px]">
          <p className="eyebrow !text-navy/50">On this page</p>
          <TocList toc={lesson.toc} />
        </div>
      </aside>
    </div>
  );
}

function TocList({ toc }: { toc: { id: string; text: string }[] }) {
  return (
    <ul className="mt-3 space-y-1.5 text-sm">
      {[...toc, { id: "practice", text: "Practice questions" }].map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`} className="block border-l-2 border-transparent pl-3 text-navy/70 hover:border-gold hover:text-navy">
            {t.text}
          </a>
        </li>
      ))}
    </ul>
  );
}
