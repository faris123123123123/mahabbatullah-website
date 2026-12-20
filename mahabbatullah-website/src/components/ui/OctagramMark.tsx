import { useId } from 'react'

interface OctagramProps {
  className?: string
  /** Menampilkan label empat dimensi di sekeliling bintang. */
  labelled?: boolean
}

const CENTER = 230
const R = 156 // jari-jari titik sudut
const SQUARE = (R / Math.SQRT2) * 2 // sisi persegi

const labels = [
  { text: 'Spiritual', x: CENTER, y: 38, anchor: 'middle' as const },
  { text: 'Sosial', x: 422, y: CENTER + 6, anchor: 'start' as const },
  { text: 'Fisik', x: CENTER, y: 434, anchor: 'middle' as const },
  { text: 'Mental', x: 38, y: CENTER + 6, anchor: 'end' as const },
]

const nodes = [
  [CENTER, CENTER - R],
  [CENTER + R, CENTER],
  [CENTER, CENTER + R],
  [CENTER - R, CENTER],
]

const D = R / Math.SQRT2
const diagonals = [
  [CENTER - D, CENTER - D],
  [CENTER + D, CENTER - D],
  [CENTER + D, CENTER + D],
  [CENTER - D, CENTER + D],
]

/**
 * Bintang delapan titik dari dua persegi yang saling menumpuk.
 * Motif geometri Islami yang dipakai sebagai satu-satunya elemen dekoratif utama.
 */
export function OctagramMark({ className, labelled = false }: OctagramProps) {
  const titleId = useId()
  const half = SQUARE / 2
  return (
    <svg
      viewBox="-30 0 520 460"
      role="img"
      aria-labelledby={titleId}
      className={className}
      fill="none"
      strokeLinejoin="round"
    >
      <title id={titleId}>
        Bintang delapan titik yang menghubungkan dimensi mental, fisik, spiritual, dan sosial
      </title>
      <circle cx={CENTER} cy={CENTER} r={R + 38} stroke="currentColor" strokeOpacity="0.18" />
      <circle cx={CENTER} cy={CENTER} r={R * 0.62} stroke="currentColor" strokeOpacity="0.18" />
      {labelled ? null : (
        <image
          href="/images/logo-mahabbatullah.png"
          x={CENTER - 78}
          y={CENTER - 78}
          width="156"
          height="156"
          preserveAspectRatio="xMidYMid meet"
        />
      )}
      <rect
        className="star-line"
        pathLength={1}
        x={CENTER - half}
        y={CENTER - half}
        width={SQUARE}
        height={SQUARE}
        stroke="#C3A574"
        strokeWidth="1.5"
      />
      <rect
        className="star-line star-line-2"
        pathLength={1}
        x={CENTER - half}
        y={CENTER - half}
        width={SQUARE}
        height={SQUARE}
        transform={`rotate(45 ${CENTER} ${CENTER})`}
        stroke="#C3A574"
        strokeWidth="1.5"
      />
      {nodes.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="#C3A574" />
      ))}
      {diagonals.map(([cx, cy]) => (
        <circle key={`d-${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#C3A574" fillOpacity="0.7" />
      ))}
      <circle cx={CENTER} cy={CENTER} r="3" fill="#C3A574" />
      {labelled
        ? labels.map((l) => (
            <text
              key={l.text}
              x={l.x}
              y={l.y}
              textAnchor={l.anchor}
              fill="currentColor"
              style={{ fontFamily: 'var(--font-display)', fontSize: 25 }}
            >
              {l.text}
            </text>
          ))
        : null}
    </svg>
  )
}
