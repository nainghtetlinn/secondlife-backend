import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AbilityModule } from '../ability/ability.module'
import { CategoriesModule } from '../categories/categories.module'
import { ProfilesModule } from '../profiles/profiles.module'
import { Item } from './entities/item.entity'
import { ItemsController } from './items.controller'
import { ItemsService } from './items.service'

@Module({
  imports: [
    TypeOrmModule.forFeature([Item]),
    CategoriesModule,
    ProfilesModule,
    AbilityModule,
  ],
  controllers: [ItemsController],
  providers: [ItemsService],
})
export class ItemsModule {}
