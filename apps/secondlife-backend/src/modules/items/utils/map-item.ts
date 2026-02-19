import { ItemResponseDto } from '../dto/item-response.dto';
import { Item } from '../entities/item.entity';

export function mapItem(i: Item): ItemResponseDto {
  return {
    id: i.id,
    title: i.title,
    description: i.description,
    city: i.city,
    condition: i.condition,
    price: i.price,
    status: i.status,
    categoryId: i.category.id,
    sellerId: i.seller.id,
    createdAt: i.createdAt,
  };
}
