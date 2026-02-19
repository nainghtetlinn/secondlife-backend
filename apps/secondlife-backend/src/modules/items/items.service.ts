import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { Item } from './entities/item.entity';
import { CategoriesService } from '../categories/categories.service';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item) private itemRepo: Repository<Item>,
    private categoryService: CategoriesService,
  ) {}

  async create(userId: string, dto: CreateItemDto): Promise<Item> {
    const category = await this.categoryService.findOneById(dto.categoryId);

    const item = this.itemRepo.create({
      ...dto,
      seller: { id: userId },
      category,
    });

    return this.itemRepo.save(item);
  }

  findAll() {
    return `This action returns all items`;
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
