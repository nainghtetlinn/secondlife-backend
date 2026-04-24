import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'
import { User } from '../../users/entities/user.entity'

@Entity()
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column()
  fullName!: string

  @Column({ type: 'text', nullable: true })
  bio!: string | null

  @Column({ type: 'text', nullable: true })
  avatarUrl!: string | null

  @Column({ type: 'text', nullable: true })
  tempAvatarUrl!: string | null

  @OneToOne(
    () => User,
    (user) => user.profile,
  )
  @JoinColumn()
  user!: User

  @CreateDateColumn()
  createdAt!: Date

  @UpdateDateColumn()
  updatedAt!: Date

  constructor(partial: Partial<Profile>) {
    Object.assign(this, partial)
  }
}
