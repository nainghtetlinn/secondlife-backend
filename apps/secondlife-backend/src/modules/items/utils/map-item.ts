import type { ItemResponseDto } from '../dto/item-response.dto'
import type { Item } from '../entities/item.entity'

export function mapItem(i: Item): ItemResponseDto {
  return {
    id: i.id,
    title: i.title,
    description: i.description,
    city: i.city,
    condition: i.condition,
    price: i.price,
    status: i.status,
    category: i.category.name,
    seller: {
      id: i.seller.user.id,
      fullName: i.seller.fullName,
    },
    createdAt: i.createdAt,
  }
}
