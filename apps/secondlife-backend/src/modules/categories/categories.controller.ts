import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { type ControllerResult } from '../../common/types';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';
import { type JwtPayload } from '../auth/types/jwt-payload.type';
import { CategoriesService } from './categories.service';
import { CategoryResponseDto } from './dto/category-response.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { mapCategory } from './utils/map-category';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @ApiOkResponse({ type: CategoryResponseDto })
  @ApiOperation({ summary: 'Create new category' })
  @Post()
  async create(
    @AuthenticatedUser() user: JwtPayload,
    @Body() dto: CreateCategoryDto,
  ): Promise<ControllerResult<CategoryResponseDto>> {
    const c = await this.categoriesService.create(dto, user);
    return mapCategory(c);
  }

  @ApiOkResponse({ type: CategoryResponseDto, isArray: true })
  @ApiOperation({ summary: 'Get all categories' })
  @Get()
  async findAll(): Promise<ControllerResult<CategoryResponseDto[]>> {
    const cs = await this.categoriesService.findAll();
    return cs.map(mapCategory);
  }

  @ApiOkResponse({ type: CategoryResponseDto })
  @ApiOperation({ summary: 'Update category' })
  @Patch(':id')
  async update(
    @AuthenticatedUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() dto: UpdateCategoryDto,
  ): Promise<ControllerResult<CategoryResponseDto>> {
    const c = await this.categoriesService.update(id, dto, user);
    return mapCategory(c);
  }

  @ApiOperation({ summary: 'Delete category' })
  @Delete(':id')
  async remove(
    @AuthenticatedUser() user: JwtPayload,
    @Param('id') id: string,
  ): Promise<ControllerResult<string>> {
    await this.categoriesService.remove(id, user);
    return id;
  }
}
