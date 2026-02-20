import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ControllerResult } from '../../common/types';
import { CreateItemDto } from './dto/create-item.dto';
import { ItemResponseDto } from './dto/item-response.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ItemsService } from './items.service';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';
import { type JwtPayload } from '../auth/types/jwt-payload.type';
import { mapItem } from './utils/map-item';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Post()
  async create(
    @AuthenticatedUser() user: JwtPayload,
    @Body() dto: CreateItemDto,
  ): Promise<ControllerResult<ItemResponseDto>> {
    const i = await this.itemsService.create(user.sub, dto);
    return mapItem(i);
  }

  @Get()
  async findAll(): Promise<ControllerResult<ItemResponseDto[]>> {
    const is = await this.itemsService.findAll();
    return is.map(mapItem);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
  ): Promise<ControllerResult<ItemResponseDto>> {
    const i = await this.itemsService.findById(id);
    return mapItem(i);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateItemDto: UpdateItemDto) {
    return this.itemsService.update(+id, updateItemDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.itemsService.remove(+id);
  }
}
