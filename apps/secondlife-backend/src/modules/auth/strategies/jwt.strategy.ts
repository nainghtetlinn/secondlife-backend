import { Injectable } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import type { JwtConfig } from 'apps/secondlife-backend/src/config'
import { ExtractJwt, Strategy } from 'passport-jwt'
import type { JwtPayload } from '../types/jwt-payload.type'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(jwtConfig: JwtConfig) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: jwtConfig.secret,
    })
  }

  validate(payload: JwtPayload): JwtPayload {
    // INFO: can fetch user from userRepo
    return payload
  }
}
