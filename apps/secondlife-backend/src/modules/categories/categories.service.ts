import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
  ) {}

  async create(dto: CreateCategoryDto): Promise<Category> {
    const slug = dto.name.toLowerCase().replace(/\s+/g, '-');

    const exists = await this.categoryRepo.findOne({
      where: [{ name: dto.name }, { slug }],
    });

    if (exists) {
      throw new ConflictException('Category already exists');
    }

    const category = this.categoryRepo.create({
      name: dto.name,
      slug,
    });

    return this.categoryRepo.save(category);
  }

  findAll(): Promise<Category[]> {
    return this.categoryRepo.find({
      order: {
        name: 'ASC',
      },
    });
  }

  async findOneById(id: string): Promise<Category> {
    const category = await this.categoryRepo.findOneBy({
      id,
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOneById(id);

    if (dto.name) {
      category.name = dto.name;
      category.slug = dto.name.toLowerCase().replace(/\s+/g, '-');
    }

    return this.categoryRepo.save(category);
  }

  async remove(id: string): Promise<Category> {
    const category = await this.findOneById(id);

    return this.categoryRepo.remove(category);
  }
}
