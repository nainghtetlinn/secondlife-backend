import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { type ControllerResult } from '../../common/types';
import { CategoriesService } from './categories.service';
import { CategoryResponseDto } from './dto/category-response.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { mapCategory } from './utils/map-category';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @ApiOperation({ summary: 'Create new category' })
  @Post()
  async create(
    @Body() dto: CreateCategoryDto,
  ): Promise<ControllerResult<CategoryResponseDto>> {
    const c = await this.categoriesService.create(dto);
    return mapCategory(c);
  }

  @ApiOperation({ summary: 'Get all categories' })
  @Get()
  async findAll(): Promise<ControllerResult<CategoryResponseDto[]>> {
    const cs = await this.categoriesService.findAll();
    return cs.map(mapCategory);
  }

  @ApiOperation({ summary: 'Update category' })
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateCategoryDto,
  ): Promise<ControllerResult<CategoryResponseDto>> {
    const c = await this.categoriesService.update(id, dto);
    return mapCategory(c);
  }

  @ApiOperation({ summary: 'Delete category' })
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<ControllerResult<string>> {
    await this.categoriesService.remove(id);
    return id;
  }
}
