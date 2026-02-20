export class ItemResponseDto {
  id!: string;
  title!: string;
  description!: string;
  price!: number;
  city!: string;
  status!: 'ACTIVE' | 'SOLD' | 'HIDDEN';
  condition!: number;
  category!: string;
  seller!: {
    id: string;
    fullName: string;
  };
  createdAt!: Date;
}
