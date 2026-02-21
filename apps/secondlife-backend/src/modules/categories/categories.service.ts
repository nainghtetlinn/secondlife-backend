import { ForbiddenError } from '@casl/ability';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AbilityFactory, Action } from '../ability/ability-factory';
import { JwtPayload } from '../auth/types/jwt-payload.type';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
    private abilityFactory: AbilityFactory,
  ) {}

  async create(dto: CreateCategoryDto, user: JwtPayload): Promise<Category> {
    const ability = this.abilityFactory.createForJwtPayload(user);
    ForbiddenError.from(ability).throwUnlessCan(Action.Create, Category);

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

  async findById(id: string): Promise<Category> {
    const category = await this.categoryRepo.findOneBy({
      id,
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async update(
    id: string,
    dto: UpdateCategoryDto,
    user: JwtPayload,
  ): Promise<Category> {
    const ability = this.abilityFactory.createForJwtPayload(user);
    ForbiddenError.from(ability).throwUnlessCan(Action.Update, Category);

    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('Update body cannot be empty');
    }

    const category = await this.findById(id);

    category.name = dto.name!;
    category.slug = dto.name!.toLowerCase().replace(/\s+/g, '-');

    return this.categoryRepo.save(category);
  }

  async remove(id: string, user: JwtPayload): Promise<Category> {
    const ability = this.abilityFactory.createForJwtPayload(user);
    ForbiddenError.from(ability).throwUnlessCan(Action.Delete, Category);

    const category = await this.findById(id);

    return this.categoryRepo.remove(category);
  }
}
