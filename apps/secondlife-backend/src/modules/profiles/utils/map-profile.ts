import type { ProfileResponseDto } from '../dto/profile-response.dto'
import type { Profile } from '../entities/profile.entity'

export function mapProfile(p: Profile): ProfileResponseDto {
  return {
    userId: p.user?.id,
    email: p.user?.email,
    fullName: p.fullName,
    bio: p.bio,
    avatarUrl: p.avatarUrl,
  }
}
