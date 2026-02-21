import {
  AbilityBuilder,
  createMongoAbility,
  ExtractSubjectType,
  InferSubjects,
  MongoAbility,
} from '@casl/ability';
import { Injectable } from '@nestjs/common';
import { JwtPayload } from '../auth/types/jwt-payload.type';
import { Category } from '../categories/entities/category.entity';
import { Item } from '../items/entities/item.entity';
import { Profile } from '../profiles/entities/profile.entity';
import { User } from '../users/entities/user.entity';

export enum Action {
  Manage = 'manage',
  Create = 'create',
  Read = 'read',
  Update = 'update',
  Delete = 'delete',
}

type Subjects =
  | InferSubjects<typeof User | typeof Profile | typeof Item | typeof Category>
  | 'all';

export type AppAbility = MongoAbility<[Action, Subjects]>;

@Injectable()
export class AbilityFactory {
  createForJwtPayload(user: JwtPayload) {
    const { can, cannot, build } = new AbilityBuilder<AppAbility>(
      createMongoAbility,
    );

    if (user.role === 'MODERATOR') {
      can(Action.Manage, 'all');

      return build({
        detectSubjectType: (item) =>
          item.constructor as ExtractSubjectType<Subjects>,
      });
    }

    /***** Category *****/
    cannot([Action.Create, Action.Update, Action.Delete], Category).because(
      'Only moderators can manage categories',
    );
    ///////////////////////////

    /***** Item *****/
    can(Action.Update, Item, {
      'seller.user.id': user.sub,
    } as any);
    cannot(Action.Update, Item, {
      'seller.user.id': {
        $ne: user.sub,
      },
    } as any).because('Users can only update their own items');
    ///////////////////////////

    return build({
      detectSubjectType: (item) =>
        item.constructor as ExtractSubjectType<Subjects>,
    });
  }
}
