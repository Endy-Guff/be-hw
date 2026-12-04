import { db } from '../db/db.js'
import type { ICreateVideoDto } from '../dto/create-video.dto.js'
import type { IVideoDto } from '../dto/video.dto.js'

export const createVideo = (data: ICreateVideoDto): IVideoDto => {
  const id = db.reduce((max, video) => Math.max(max, video.id + 1), 0)

  const createdAt = new Date()
  const publicationDate = new Date(createdAt.getTime() + 24 * 60 * 60 * 1000)

  return {
    id,
    title: data.title,
    author: data.author,
    canBeDownloaded: false,
    minAgeRestriction: null,
    createdAt: createdAt.toISOString(),
    publicationDate: publicationDate.toISOString(),
    availableResolutions: data.availableResolutions ?? [],
  }
}