import {
  type DataSource,
  type EntitySubscriberInterface,
  EventSubscriber,
  type InsertEvent,
} from 'typeorm'
import { User } from './entities/user.entity'

@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface<User> {
  constructor(dataSource: DataSource) {
    dataSource.subscribers.push(this)
  }

  listenTo() {
    return User
  }

  afterInsert(event: InsertEvent<User>): Promise<any> | void {
    console.log(
      'AFTER USER INSERTED: ',
      'Sending welcome email to ' + event.entity.email.split('@')[0] + '...',
    )
  }
}
