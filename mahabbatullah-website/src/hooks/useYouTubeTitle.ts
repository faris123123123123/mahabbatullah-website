import { useEffect, useState } from 'react'

/**
 * Mengambil judul video dari oEmbed YouTube. Bila gagal (offline, diblokir, video privat),
 * kembali ke judul cadangan sehingga tampilan tidak pernah kosong.
 */
export function useYouTubeTitle(videoId: string, fallback: string): string {
  const [title, setTitle] = useState(fallback)

  useEffect(() => {
    const controller = new AbortController()
    const url = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(
      `https://www.youtube.com/watch?v=${videoId}`,
    )}`
    fetch(url, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { title?: string }) => {
        if (data.title) setTitle(data.title)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [videoId])

  return title
}
