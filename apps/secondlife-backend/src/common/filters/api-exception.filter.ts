import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { ValidationFailedException } from '../exceptions/validation-failed.exception';
import { ApiResponse } from '../types';
import { ForbiddenError } from '@casl/ability';

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let error: any = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = exception.message;

      if (exception instanceof ValidationFailedException) {
        error = exception.validationErrors;
      }
    } else if (exception instanceof ForbiddenError) {
      status = HttpStatus.FORBIDDEN;
      message = exception.message;
    }

    const apiResponse: ApiResponse<undefined> = {
      success: false,
      message,
      error,
    };

    response.status(status).json(apiResponse);
  }
}
