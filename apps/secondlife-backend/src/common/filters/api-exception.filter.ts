import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common'
import type { Response } from 'express'
import { ValidationFailedException } from '../exceptions/validation-failed.exception'
import type { ApiResponse } from '../types'

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()

    let status = HttpStatus.INTERNAL_SERVER_ERROR
    let message = 'Internal server error'
    let error: any

    if (exception instanceof HttpException) {
      status = exception.getStatus()
      message = exception.message

      if (exception instanceof ValidationFailedException) {
        error = exception.validationErrors
      }
    }

    console.log(exception)

    const apiResponse: ApiResponse<undefined> = {
      success: false,
      message,
      error,
    }

    response.status(status).json(apiResponse)
  }
}
