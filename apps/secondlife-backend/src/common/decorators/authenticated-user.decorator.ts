import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { type Request } from 'express';

import { User } from '../../modules/users/entities/user.entity';

export const AuthenticatedUser = createParamDecorator(
  (_, ctx: ExecutionContext) => {
    return ctx.switchToHttp().getRequest<Request>().user as User;
  },
);
