import { AVAILABLE_RESOLUTIONS } from '../dto/video.dto.js'
import type { ICreateVideoDto } from '../dto/create-video.dto.js'
import type { IErrorMessage } from '../errors/api-error.js'

export const validateCreateVideoDto = (body: ICreateVideoDto): IErrorMessage[] => {
  const errors: IErrorMessage[] = []

  if (typeof body.title !== 'string' || body.title.trim().length === 0 || body.title.length > 40) {
    errors.push({ message: 'title is required, max length 40', field: 'title' })
  }

  if (typeof body.author !== 'string' || body.author.trim().length === 0 || body.author.length > 20) {
    errors.push({ message: 'author is required, max length 20', field: 'author' })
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

  return errors
}