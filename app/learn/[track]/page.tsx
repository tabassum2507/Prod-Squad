import Link from "next/link";
import { notFound } from "next/navigation";
import LessonSidebar from "@/components/LessonSidebar";
import TrackIcon from "@/components/TrackIcon";
import TrackLessonList from "@/components/TrackLessonList";
import { TRACKS, getTrack, practiceHref } from "@/lib/catalog";

export function generateStaticParams() {
  return TRACKS.map((t) => ({ track: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  return { title: getTrack(track)?.name ?? "Learn" };
}

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track: slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 lg:grid-cols-[260px_1fr] lg:py-12">
      <aside>
        <LessonSidebar currentTrack={track.slug} />
      </aside>
      <div>
        <Link href="/learn" className="text-sm font-medium text-navy/60 hover:text-navy">← All tracks</Link>
        <span className="mt-5 grid h-14 w-14 place-items-center rounded-xl border-2 border-gold bg-navy text-gold">
          <TrackIcon track={track.slug} className="h-7 w-7" />
        </span>
        <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">{track.name}</h1>
        <p className="mt-3 max-w-2xl text-lg text-navy/75">{track.description}</p>
        <TrackLessonList trackSlug={track.slug} />
        <div className="mt-8 rounded-2xl bg-navy p-6 text-cream">
          <p className="font-serif text-xl font-semibold">Ready to test yourself?</p>
          <p className="mt-1 text-cream/80">Take a mock interview in this track and get graded on its rubric.</p>
          <Link href={practiceHref(track.slug)} className="btn btn-gold mt-4">
            Practice {track.name} →
          </Link>
        </div>
      </div>
    </div>
  );
}
