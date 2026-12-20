export function PlaceholderBadge({ label = 'Menunggu verifikasi' }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-gold-deep/60 px-3 py-0.5 text-xs font-medium text-gold-deep">
      {label}
    </span>
  )
}
