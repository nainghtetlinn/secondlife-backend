import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoriesService } from '../categories/categories.service';
import { ProfilesService } from '../profiles/profiles.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { Item } from './entities/item.entity';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item) private itemRepo: Repository<Item>,
    private categoryService: CategoriesService,
    private profileService: ProfilesService,
  ) {}

  async create(userId: string, dto: CreateItemDto): Promise<Item> {
    const category = await this.categoryService.findOneById(dto.categoryId);
    const profile = await this.profileService.findByUserId(userId);

    const item = this.itemRepo.create({
      ...dto,
      seller: profile,
      category,
    });

    return this.itemRepo.save(item);
  }

  findAll(): Promise<Item[]> {
    return this.itemRepo.find({
      relations: ['seller', 'seller.user', 'category'],
      where: {
        status: 'ACTIVE',
      },
      order: {
        createdAt: 'DESC',
      },
      select: {
        category: {
          name: true,
        },
        seller: {
          fullName: true,
          user: {
            id: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} item`;
  }

  update(id: number, updateItemDto: UpdateItemDto) {
    return `This action updates a #${id} item`;
  }

  remove(id: number) {
    return `This action removes a #${id} item`;
  }
}
