export const AVAILABLE_RESOLUTIONS = [
  'P144',
  'P240',
  'P360',
  'P480',
  'P720',
  'P1080',
  'P1440',
  'P2160',
  'P4320',
] as const

export type TAvailableResolution = (typeof AVAILABLE_RESOLUTIONS)[number]

export interface IVideoDto {
  id: number
  title: string
  author: string
  canBeDownloaded: boolean
  minAgeRestriction: number | null
  createdAt: string
  publicationDate: string
  availableResolutions: TAvailableResolution[]
}