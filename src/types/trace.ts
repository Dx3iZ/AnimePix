export interface AnilistTitle {
  english?: string
  native?: string
}

export interface Anilist {
  id: number
  title?: AnilistTitle
  episodes?: number
  idMal: number
  type: string
  format: string
  genres: string[]
  bannerImage: string
  externalLinks: []
}

export interface TraceResult {
  anilist: number | Anilist
  filename: string
  episode: number
  similarity: number
  from: number
  to: number
  duration: number
  image: string
  video: string
}

export interface TraceResponse {
  result: TraceResult[]
}