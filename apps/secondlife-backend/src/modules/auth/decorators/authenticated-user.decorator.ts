import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { type Request } from 'express';

import { JwtPayload } from '../types/jwt-payload.type';

export const AuthenticatedUser = createParamDecorator(
  (_, ctx: ExecutionContext) => {
    return ctx.switchToHttp().getRequest<Request>().user as JwtPayload;
  },
);
