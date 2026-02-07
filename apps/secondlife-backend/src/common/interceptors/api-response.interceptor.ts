import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';
import { ApiResponse, ControllerResult } from '../types';

@Injectable()
export class ApiResponseInterceptor<T> implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<ControllerResult<T>>,
  ): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((res) => {
        if (res && typeof res === 'object' && 'data' in res) {
          return {
            success: true,
            message: res.message || 'Success',
            data: res.data,
            meta: res.meta,
          };
        }

        return {
          success: true,
          message: 'Success',
          data: res,
        };
      }),
    );
  }
}
