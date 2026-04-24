import type { UserRole } from '../../users/entities/user.role'

export type JwtPayload = {
  sub: string
  email: string
  role: UserRole
}
