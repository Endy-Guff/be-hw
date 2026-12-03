import { AVAILABLE_RESOLUTIONS } from '../dto/video.dto.js'
import type { IUpdateVideoDto } from '../dto/update-video.dto.js'
import type { IErrorMessage } from '../errors/api-error.js'

const isISODate = (value: string) => !Number.isNaN(Date.parse(value))

export const validateUpdateVideoDto = (body: IUpdateVideoDto): IErrorMessage[] => {
  const errors: IErrorMessage[] = []

  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim().length === 0 || body.title.length > 40) {
      errors.push({ message: 'title is required, max length 40', field: 'title' })
    }
  }

  if (body.author !== undefined) {
    if (typeof body.author !== 'string' || body.author.trim().length === 0 || body.author.length > 20) {
      errors.push({ message: 'author is required, max length 20', field: 'author' })
    }
  }

  if (body.availableResolutions !== undefined) {
    const isValid =
      Array.isArray(body.availableResolutions) &&
      body.availableResolutions.every(r =>
        (AVAILABLE_RESOLUTIONS as readonly string[]).includes(r),
      )

    if (!isValid) {
      errors.push({
        message: `availableResolutions must contain only one of: ${AVAILABLE_RESOLUTIONS.join(', ')}`,
        field: 'availableResolutions',
      })
    }
  }

  if (body.canBeDownloaded !== undefined && typeof body.canBeDownloaded !== 'boolean') {
    errors.push({ message: 'canBeDownloaded must be boolean', field: 'canBeDownloaded' })
  }

  if (body.minAgeRestriction !== undefined && body.minAgeRestriction !== null) {
    if (typeof body.minAgeRestriction !== 'number' || body.minAgeRestriction < 1 || body.minAgeRestriction > 16) {
      errors.push({ message: 'minAgeRestriction must be null or between 1 and 16', field: 'minAgeRestriction' })
    }
  }

  if (body.publicationDate !== undefined) {
    if (typeof body.publicationDate !== 'string' || !isISODate(body.publicationDate)) {
      errors.push({ message: 'publicationDate must be a valid ISO date string', field: 'publicationDate' })
    }
  }

  return errors
}