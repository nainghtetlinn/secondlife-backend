import { CategoryResponseDto } from '../dto/category-response.dto';
import { Category } from '../entities/category.entity';

export function mapCategory(c: Category): CategoryResponseDto {
  return {
    id: c.id,
    name: c.name,
    slug: c.slug,
  };
}
