import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Category } from '../../categories/entities/category.entity';
import { User } from '../../users/entities/user.entity';

@Entity()
export class Item {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column('text')
  description!: string;

  @Column('decimal', { precision: 12, scale: 2 })
  price!: number;

  @Column()
  city!: string;

  @Column({ default: 'ACTIVE' })
  status!: 'ACTIVE' | 'SOLD' | 'HIDDEN';

  @Column('int')
  condition!: number;

  @ManyToOne(() => User)
  @JoinColumn()
  seller!: User;

  @ManyToOne(() => Category)
  @JoinColumn()
  category!: Category;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
