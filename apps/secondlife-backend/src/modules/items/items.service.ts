import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
    const category = await this.categoryService.findById(dto.categoryId);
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

  async findById(id: string): Promise<Item> {
    const item = await this.itemRepo.findOne({
      relations: ['seller', 'seller.user', 'category'],
      where: {
        id,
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

    if (!item) throw new NotFoundException('Item not found');

    return item;
  }

  async update(id: string, dto: UpdateItemDto): Promise<Item> {
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('Update body cannot be empty');
    }

    const item = await this.findById(id);

    Object.assign(item, dto);

    return this.itemRepo.save(item);
  }

  async remove(id: string): Promise<Item> {
    const item = await this.findById(id);

    return this.itemRepo.remove(item);
  }
}
