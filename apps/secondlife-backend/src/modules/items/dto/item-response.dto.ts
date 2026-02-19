export class ItemResponseDto {
  id!: string;
  title!: string;
  description!: string;
  price!: number;
  city!: string;
  status!: 'ACTIVE' | 'SOLD' | 'HIDDEN';
  condition!: number;
  sellerId!: string;
  categoryId!: string;
  createdAt!: Date;
}
