import { Exclude } from 'class-transformer'
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'
import { Profile } from '../../profiles/entities/profile.entity'
import { UserRole } from './user.role'

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column({
    unique: true,
  })
  email!: string

  @Column()
  @Exclude()
  password!: string

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role!: UserRole

  @OneToOne(
    () => Profile,
    (profile) => profile.user,
    { cascade: true },
  )
  profile?: Profile

  @CreateDateColumn()
  createdAt!: Date

  @UpdateDateColumn()
  updatedAt!: Date

  constructor(partial: Partial<User>) {
    Object.assign(this, partial)
  }
}
