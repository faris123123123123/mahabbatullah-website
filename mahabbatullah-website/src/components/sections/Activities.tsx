import { useState } from 'react'
import { Play } from 'lucide-react'
import { activities, type Activity } from '../../data/activities'
import { useYouTubeTitle } from '../../hooks/useYouTubeTitle'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

function VideoCard({ activity }: { activity: Activity }) {
  const [playing, setPlaying] = useState(false)
  const [thumbFailed, setThumbFailed] = useState(false)
  const title = useYouTubeTitle(activity.videoId, activity.fallbackTitle)
  const watchUrl = `https://www.youtube.com/watch?v=${activity.videoId}`

  return (
    <li>
      <div className="relative aspect-video overflow-hidden bg-forest-deep">
        {playing ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${activity.videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Putar video: ${title}`}
            className="group absolute inset-0 size-full"
          >
            {!thumbFailed ? (
              <img
                src={`https://i.ytimg.com/vi/${activity.videoId}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                width={480}
                height={360}
                onError={() => setThumbFailed(true)}
                className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : null}
            <span className="absolute inset-0 bg-forest-deep/35 transition-colors group-hover:bg-forest-deep/20" />
            <span className="absolute left-1/2 top-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-forest-deep transition-transform group-hover:scale-105">
              <Play size={26} fill="currentColor" aria-hidden="true" className="ml-1" />
            </span>
          </button>
        )}
      </div>
      <h3 className="mt-5 text-xl leading-snug text-forest sm:text-[1.35rem]">{title}</h3>
      {activity.date || activity.location ? (
        <p className="mt-1 text-sm text-charcoal/70">
          {[activity.date, activity.location].filter(Boolean).join(' · ')}
        </p>
      ) : null}
      {activity.description ? <p className="mt-2 text-charcoal/80">{activity.description}</p> : null}
      <a
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-11 items-center text-[0.95rem] font-medium text-forest underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-gold-deep"
      >
        Buka di YouTube
        <span className="sr-only"> (tab baru)</span>
      </a>
    </li>
  )
}

export function Activities() {
  return (
    <section id="activities" aria-labelledby="activities-title" className="py-14 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          id="activities-title"
          title="Kegiatan dan rekam jejak"
          description="Dokumentasi kegiatan dalam bentuk video. Tanggal, lokasi, dan keterangan lengkap akan ditambahkan setelah dikonfirmasi."
        />
        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:mt-14 sm:gap-y-14 md:grid-cols-2">
          {activities.map((a) => (
            <VideoCard key={a.id} activity={a} />
          ))}
        </ul>
      </Container>
    </section>
  )
}
