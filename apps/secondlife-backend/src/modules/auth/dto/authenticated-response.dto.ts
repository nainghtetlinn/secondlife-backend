import { User } from '../../users/entities/user.entity';

export class AuthenticatedResponseDto {
  user!: User;
  token!: string;
}
