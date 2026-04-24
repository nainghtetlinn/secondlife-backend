import {
  AbilityBuilder,
  createMongoAbility,
  type ExtractSubjectType,
  ForbiddenError,
  type InferSubjects,
  type MongoAbility,
} from '@casl/ability'
import { ForbiddenException, Injectable } from '@nestjs/common'
import type { JwtPayload } from '../auth/types/jwt-payload.type'
import { Category } from '../categories/entities/category.entity'
import { Item } from '../items/entities/item.entity'
import type { Profile } from '../profiles/entities/profile.entity'
import type { User } from '../users/entities/user.entity'
import { UserRole } from '../users/entities/user.role'

export enum Action {
  Manage = 'manage',
  Create = 'create',
  Read = 'read',
  Update = 'update',
  Delete = 'delete',
}

type Subjects =
  | InferSubjects<typeof User | typeof Profile | typeof Item | typeof Category>
  | 'all'

export type AppAbility = MongoAbility<[Action, Subjects]>

@Injectable()
export class AbilityFactory {
  createForJwtPayload(user: JwtPayload) {
    const { can, cannot, build } = new AbilityBuilder<AppAbility>(
      createMongoAbility,
    )

    if (user.role === UserRole.ADMIN) {
      /***** ADMIN *****/
      can(Action.Manage, 'all')
    } else if (user.role === UserRole.MODERATOR) {
      /***** MODERATOR *****/

      /***** Category *****/
      can(Action.Manage, Category)
      ///////////////////////////

      /***** Item *****/
      can([Action.Update, Action.Delete], Item)
      ///////////////////////////
    } else {
      /***** USER *****/

      /***** Category *****/
      cannot([Action.Create, Action.Update, Action.Delete], Category).because(
        'Only moderators can manage categories',
      )
      ///////////////////////////

      /***** Item *****/
      can([Action.Update, Action.Delete], Item, {
        'seller.user.id': user.sub,
      } as any)
      cannot([Action.Update, Action.Delete], Item, {
        'seller.user.id': {
          $ne: user.sub,
        },
      } as any).because('Users can only manage their own items')
      ///////////////////////////
    }

    return build({
      detectSubjectType: (item) =>
        item.constructor as ExtractSubjectType<Subjects>,
    })
  }

  checkPermission(user: JwtPayload, action: Action, subject: Subjects) {
    const ability = this.createForJwtPayload(user)

    try {
      ForbiddenError.from(ability).throwUnlessCan(action, subject)
    } catch (error) {
      if (error instanceof ForbiddenError) {
        throw new ForbiddenException(error.message)
      }
      throw error
    }
  }
}
