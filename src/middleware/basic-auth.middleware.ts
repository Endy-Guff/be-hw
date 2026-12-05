import { type Request, type Response, type NextFunction } from 'express'
import { ApiError } from '../errors/api-error'

const AUTH_LOGIN = process.env.AUTH_LOGIN ?? 'admin'
const AUTH_PASSWORD = process.env.AUTH_PASSWORD ?? 'qwerty'

export const basicAuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return next(ApiError.unauthorized())
  }

  const encoded = authHeader.slice('Basic '.length)
  let login = ''
  let password = ''

  try {
    const [parsedLogin, parsedPassword] = Buffer.from(encoded, 'base64').toString('utf-8').split(':')
    login = parsedLogin ?? ''
    password = parsedPassword ?? ''
  } catch {
    return next(ApiError.unauthorized())
  }

  if (login !== AUTH_LOGIN || password !== AUTH_PASSWORD) {
    return next(ApiError.unauthorized())
  }

  next()
}