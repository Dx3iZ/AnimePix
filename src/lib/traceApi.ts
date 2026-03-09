import { TraceResponse } from "@/types/trace"

export async function searchAnimeByImage(imageUrl: string): Promise<TraceResponse> {
  const res = await fetch(
    `https://api.trace.moe/search?anilistInfo&url=${encodeURIComponent(imageUrl)}`
  )

  if (!res.ok) {
    throw new Error("API request failed")
  }

  const data: TraceResponse = await res.json()
  return data
}