import { TraceResult } from "@/types/trace"
import { formatMin } from "./formatMin"

export function filterResults(results: TraceResult[]): TraceResult[] {
  const seen = new Set<string>()

  return results.filter((r) => {
    const anilistId = typeof r.anilist === 'number' ? r.anilist : r.anilist.id
    const key = `${anilistId}-${r.episode}-${formatMin(r.from)}-${formatMin(r.to)}`
    
    if (seen.has(key)) return false

    seen.add(key)
    return true
  })
}