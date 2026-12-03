import type { TAvailableResolution } from './video.dto.js'

export interface IUpdateVideoDto {
  title?: string
  author?: string
  availableResolutions?: TAvailableResolution[]
  canBeDownloaded?: boolean
  minAgeRestriction?: number | null
  publicationDate?: string
}