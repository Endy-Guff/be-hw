import { type Response } from 'express'

export interface IErrorMessage {
  message: string
  field: string
}

export class ApiError extends Error {
  statusCode: number
  errorsMessages: IErrorMessage[]

  constructor(statusCode: number, messages: IErrorMessage[]) {
    super(messages.map(m => m.message).join('; '))
    this.statusCode = statusCode
    this.errorsMessages = messages
  }

  static badRequest(messages: IErrorMessage[]) {
    return new ApiError(400, messages)
  }

  static unauthorized(message = 'Unauthorized') {
    return new ApiError(401, [{ message, field: 'authorization' }])
  }

  static notFound(field = 'id', message = 'Not found') {
    return new ApiError(404, [{ message, field }])
  }

  send(res: Response) {
    return res.status(this.statusCode).json({ errorsMessages: this.errorsMessages })
  }
}