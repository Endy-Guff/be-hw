import { type Request, type Response, type NextFunction } from 'express'
import { validationResult } from 'express-validator'
import { ApiError } from '../errors/api-error'

// Запускается после цепочки валидаций (body(), query() и т.д.).
// Собирает все ошибки валидации из req и пробрасывает ApiError(400) в error-handler.
export const validateRequest = (req: Request, _res: Response, next: NextFunction) => {
  const result = validationResult(req)

  if (!result.isEmpty()) {
    return next(
      ApiError.badRequest(
        result.array().map((error) => ({
          message: error.msg,
          field: error.type === 'field' ? error.path : error.type,
        })),
      ),
    )
  }

  next()
}