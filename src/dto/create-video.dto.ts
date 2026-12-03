import type { TAvailableResolution } from './video.dto.js'

export interface ICreateVideoDto {
  title: string
  author: string
  availableResolutions?: TAvailableResolution[]
}